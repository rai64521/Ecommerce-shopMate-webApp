// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { axiosInstance } from "../../lib/axios";
// import { toast } from "react-toastify";


// // export const fetchMyOrders = createAsyncThunk("order/orders/me" , async(_, thunkAPI) => {
// //   try {
// //     const res = await axiosInstance.get("/order/orders/me");
// //     return res.data.myOrder;
// //   } catch (error) {
// //     return thunkAPI.rejectWithValue(error.response.data.message);
// //   }
// // });

// // AI CODE 
// export const fetchMyOrders = createAsyncThunk(
//   "order/orders/me",
//   async (_, thunkAPI) => {
//     try {
//       const res = await axiosInstance.get("/order/orders/me");
//       return res.data.myOrders;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || error.message
//       );
//     }
//   }
// );

// export const placeOrder = createAsyncThunk("order/new" , async(data, thunkAPI) => {
//   try {
//     const res = await axiosInstance.post("/order/new", data);
//     toast.success(res.data.message);
//     return res.data;
//   } catch (error) {
//     toast.error(error.response.data.message || "Failed to place order, try again.");
//     return thunkAPI.rejectWithValue(error.response.data.message);
//   }
// });

// const orderSlice = createSlice({
//   name: "order",
//   // initialState: {
//   //   myOrders: [],
//   //   fetchingOrders: false,
//   //   placingOrder: false,
//   //   finalPrice: null,
//   //   orderStep: 1,
//   //   paymentIntent: "",
//   // },

//   // AI CODE 
//   initialState: {
//     myOrders: [],
//     fetchingOrders: false,
//     placingOrder: false,
//     finalPrice: null,
//     orderStep: 1,
//     paymentIntent: "",
//     orderId: null,
// },
//   // reducers: {
//   //   toggleOrderStep(state){
//   //     state.orderStep = 1
//   //   },
//   // },

//   // AI CODE
//   toggleOrderStep(state){
//     state.orderStep = 1;
//     state.paymentIntent = "";
//     state.orderId = null;
//     state.finalPrice = null;
// },
//   extraReducers: (builder) => {
//     builder
//     .addCase(fetchMyOrders.pending, (state) => {
//       state.fetchingOrders = true;
//     })
//     .addCase(fetchMyOrders.fulfilled, (state, action) => {
//       state.fetchingOrders = false;
//       state.myOrders = action.payload;
//     })
//     .addCase(fetchMyOrders.rejected, (state) => {
//       state.fetchingOrders = false;
//     })
//     .addCase(placeOrder.pending, (state) => {
//       state.placingOrder = true;
//     })
//     // .addCase(placeOrder.fulfilled, (state, action) => {
//     //   state.placingOrder = false;
//     //   state.finalPrice = action.payload.total_price;
//     //   state.paymentIntent = action.payload.paymentIntent;
//     //   state.orderStep = 2;
//     // })

//     //AI CODE
//     .addCase(placeOrder.fulfilled, (state, action) => {
//     state.placingOrder = false;
//     state.finalPrice = action.payload.total_price;
//     state.paymentIntent = action.payload.paymentIntent;
//     state.orderId = action.payload.orderId;
//     state.orderStep = 2;
// })
//     .addCase(placeOrder.rejected, (state) => {
//       state.placingOrder = false;
//     })
//   },
// });

// export default orderSlice.reducer;
// export const { toggleOrderStep } = orderSlice.actions;






import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

export const fetchMyOrders = createAsyncThunk(
  "order/orders/me",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/order/orders/me");
      return res.data.myOrders;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const placeOrder = createAsyncThunk(
  "order/new",
  async (data, thunkAPI) => {
    try {
      const res = await axiosInstance.post("/order/new", data);
      toast.success(res.data.message);
      return res.data;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to place order, try again."
      );
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const orderSlice = createSlice({
  name: "order",

  initialState: {
    myOrders: [],
    fetchingOrders: false,
    placingOrder: false,
    finalPrice: null,
    orderStep: 1,
    paymentIntent: "",
    orderId: null,
  },

  reducers: {
    toggleOrderStep(state) {
      state.orderStep = 1;
      state.paymentIntent = "";
      state.orderId = null;
      state.finalPrice = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchMyOrders.pending, (state) => {
        state.fetchingOrders = true;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.fetchingOrders = false;
        state.myOrders = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state) => {
        state.fetchingOrders = false;
      })
      .addCase(placeOrder.pending, (state) => {
        state.placingOrder = true;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.placingOrder = false;
        state.finalPrice = action.payload.total_price;
        state.paymentIntent = action.payload.paymentIntent;
        state.orderId = action.payload.orderId;
        state.orderStep = 2;
      })
      .addCase(placeOrder.rejected, (state) => {
        state.placingOrder = false;
      });
  },
});

export default orderSlice.reducer;

export const { toggleOrderStep } = orderSlice.actions;
