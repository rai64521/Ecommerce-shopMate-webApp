import ErrorHandler from "../middlewares/errorMiddleware.js";
import {catchAsyncError} from "../middlewares/catchAsyncError.js";
import database from "../database/db.js";
import {generatePaymentIntent} from "../utils/generatePaymentIntent.js"

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const placeNewOrder = catchAsyncError(async (req, res, next) => {
    const {full_name, state, city, country, address, pincode, phone, orderedItems} = req.body;

    if(!full_name ||  !state ||  !city ||  !country ||  !address ||  !pincode ||  !phone){
        return next(new ErrorHandler("Please provide complete shipping details", 400));
    };

    const items = Array.isArray(orderedItems) ? orderedItems : JSON.parse(orderedItems);

    if(!items || items.length === 0){
        return next(new ErrorHandler("No items in cart.", 400));
    }

    const productIds = items.map(items => items.product.id);
    const {rows: products} = await database.query(` SELECT id, price, stock, name FROM products WHERE id = ANY($1::uuid[]) `, [productIds]);

    let total_price = 0;
    const values = [];
    const placeholder = [];

    items.forEach((item, index) => {
        const product = products.find(p => p.id === item.product.id);

        if(!product){
            return next(new ErrorHandler(`Product not found for ID: ${item.product.id}`, 404))
        }

        if(item.quantity > product.stock){
            return next(new ErrorHandler(`Only ${product.stock} units available for ${product.name}`, 400))

        }

        const itemTotal = product.price * item.quantity;
        total_price += itemTotal;


        values.push(null, product.id, item.quantity, product.price, item.product.images[0] || "", product.name);


        const offset = index * 6;

        placeholder.push(`($${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4}, $${offset + 5}, $${offset + 6})`)

      
    });

    const tax_price = 0.18;
    const shipping_price = total_price >= 50 ? 0 : 2;
    total_price = Math.round(total_price + total_price * tax_price + shipping_price);



    const orderResult = await database.query(`INSERT INTO orders (buyer_id, total_price, tax_price, shipping_price) VALUES ($1, $2, $3, $4) RETURNING *`, [req.user.id, total_price, tax_price, shipping_price]);

    const orderId = orderResult.rows[0].id;

    for(let i = 0; i < values.length; i +=6 ){
        values[i] = orderId;
    }

    await database.query(`

        INSERT INTO order_items (order_id, product_id, quantity, price, image, title) 
        VALUES ${placeholder.join(", ")} RETURNING *
        
        `, values);

    await database.query(`

        INSERT INTO shipping_info (order_id, full_name, state, city, country, address, pincode, phone)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *
        
        `, [orderId, full_name, state, city, country, address, pincode, phone]);

    const paymentResponse = await generatePaymentIntent(orderId, total_price);

    if(!paymentResponse.success){
        return next(new ErrorHandler("Payment failed. Try again.", 500));
    }
    // res.status(200).json({
    //     success: true,
    //     message: "Order placed successfully. please proceed to payment",
    //     paymentIntent: paymentResponse.clientSecret,
    //     total_price,
    // })
    // AI CODE
    res.status(200).json({
    success: true,
    message: "Order placed successfully. please proceed to payment",
    paymentIntent: paymentResponse.clientSecret,
    total_price,
    orderId
});



});


export const fetchSingleOrder = catchAsyncError(async(req, res, next) => {
    const {orderId} = req.params;

    const result  = await database.query(`
    SELECT 
    o.*, 
    COALESCE(
        json_agg(
            json_build_object(
                'order_item_id', oi.id,
                'order_id', oi.order_id,
                'product_id', oi.product_id,
                'quantity', oi.quantity,
                'price', oi.price
            )
        ) FILTER (WHERE oi.id IS NOT NULL), '[]'
    ) AS order_items,
    json_build_object(
        'full_name', s.full_name,
        'state', s.state,
        'city', s.city,
        'country', s.country,
        'address', s.address,
        'pincode', s.pincode,
        'phone', s.phone
    ) AS shipping_info
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN shipping_info s ON o.id = s.order_id
    WHERE o.id = $1
    GROUP BY o.id, s.id;
`, [orderId]);

res.status(200).json({
    success: true,
    message: "Orders fetch.",
    orders: result.rows[0],
});
});


export const fetchMyOrders = catchAsyncError(async (req, res, next) => {
    const result = await database.query(`
        
        SELECT o.*, COALESCE(
    json_agg(
      json_build_object(
          'order_item_id', oi.id,
                'order_id', oi.order_id,
                'product_id', oi.product_id,
                'quantity', oi.quantity,
                'price', oi.price,
                'image', oi.image,
                'title', oi.title
      ) 
    ) FILTER (WHERE oi.id IS NOT NULL), '[]'
    ) AS order_items,
       json_build_object(
        'full_name', s.full_name,
        'state', s.state,
        'city', s.city,
        'country', s.country,
        'address', s.address,
        'pincode', s.pincode,
        'phone', s.phone
    ) AS shipping_info 
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN shipping_info s ON o.id = s.order_id
      WHERE o.buyer_id = $1 AND o.paid_at IS NOT NULL
      GROUP BY o.id, s.id

        `,[req.user.id]);

    res.status(200).json({
        success: true,
        message: "All your order are fetched",
        myOrders: result.rows,
    });
});

export const fetchAllOrders = catchAsyncError(async (req, res, next) => {
    const result = await database.query(`
        
        SELECT o.*,
    COALESCE(json_agg(
      json_build_object(
        'order_item_id', oi.id,
                'order_id', oi.order_id,
                'product_id', oi.product_id,
                'quantity', oi.quantity,
                'price', oi.price,
                'image', oi.image,
                'title', oi.title
      )
    ) FILTER (WHERE oi.id IS NOT NULL), '[]' ) AS order_items, json_build_object(
    'full_name', s.full_name,
        'state', s.state,
        'city', s.city,
        'country', s.country,
        'address', s.address,
        'pincode', s.pincode,
        'phone', s.phone 
    ) AS shipping_info
     FROM orders o
     LEFT JOIN order_items oi ON o.id = oi.order_id
     LEFT JOIN shipping_info s ON o.id = s.order_id
     WHERE o.paid_at IS NOT NULL
     GROUP BY o.id, s.id


        `, );

    res.status(200).json({
        success: true,
        message: "All orders fetched",
        orders: result.rows,
    })
});

export const updateOrderStatus = catchAsyncError(async (req, res, next) => {
    const { status } = req.body;
    if(!status){
        return next(new ErrorHandler("Provide a valid status for order.", 400));
    }
    const {orderId} = req.params;
    const results = await database.query(`
        SELECT * FROM orders WHERE id = $1
        `, [orderId]);

    if(results.rows.length === 0){
        return next(new ErrorHandler("Invalid order Id." , 404) )
    }

    const updatedOrder = await database.query(`
        UPDATE orders SET order_status = $1 WHERE id = $2 RETURNING *
        `, [status, orderId]);
    
    res.status(200).json({
        success: true,
        message: "Order status updated",
        updatedOrder: updatedOrder.rows[0],
    });
});

export const deleteOrder = catchAsyncError(async(req, res, next) => {

    const {orderId} = req.params;

    const results = await database.query(`
        DELETE FROM orders WHERE id = $1 RETURNING *
        `, [orderId]);

    if(results.rows.length === 0){
        return next(new ErrorHandler("Invalid order Id"));
    }

    res.status(200).json({
        success: true,
        message: "Order deleted.",
        order: results.rows[0],
    });
    
});



// Additional AI CODE
export const verifyOrderPayment = catchAsyncError(async (req, res, next) => {

    const { orderId } = req.body;

    if (!orderId) {
        return next(new ErrorHandler("Order ID is required.", 400));
    }

    const result = await database.query(`
        SELECT
            o.id,
            o.total_price,
            p.payment_intent_id
        FROM orders o
        JOIN payments p ON p.order_id = o.id
        WHERE o.id = $1 AND o.buyer_id = $2
        LIMIT 1
    `, [orderId, req.user.id]);

    if (result.rows.length === 0) {
        return next(new ErrorHandler("Order or payment not found.", 404));
    }

    const order = result.rows[0];

    // Verify payment from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(
        order.payment_intent_id
    );

    if (paymentIntent.status !== "succeeded") {
        return next(new ErrorHandler("Payment is not successful.", 400));
    }

    // Verify amount and currency
    if (
        paymentIntent.amount_received !== Math.round(Number(order.total_price) * 100) ||
        paymentIntent.currency !== "usd"
    ) {
        return next(new ErrorHandler("Payment amount verification failed.", 400));
    }

    // Update payment status
    await database.query(`
        UPDATE payments
        SET payment_status = 'Paid'
        WHERE order_id = $1
    `, [orderId]);

    // Update order paid_at
    await database.query(`
        UPDATE orders
        SET paid_at = COALESCE(paid_at, NOW())
        WHERE id = $1
    `, [orderId]);

    res.status(200).json({
        success: true,
        message: "Payment verified successfully."
    });

});





