import ErrorHandler from "../middlewares/errorMiddleware.js";
import {catchAsyncError} from "../middlewares/catchAsyncError.js";
import database from "../database/db.js";
import {generatePaymentIntent} from "../utils/generatePaymentIntent.js"

// export const placeNewOrder = 