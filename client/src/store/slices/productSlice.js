// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import { axiosInstance } from "../../lib/axios";
// import { toast } from "react-toastify";
// import { toggleAIModal } from "./popupSlice";
// import { useSelector } from "react-redux";


// export const fetchAllProducts = createAsyncThunk("product/fetchAll", async({
//   availability = "", price = "0-10000", category = "", ratings = "", search = "", page = 1,
// }, thunkAPI ) => {

//   try {
//     const params = new URLSearchParams();

//     if(category) params.append("category", category);
//     if(price) params.append("price", price);
//     if(search) params.append("search", search);
//     if(ratings) params.append("ratings", ratings);
//     if(availability) params.append("availability", availability);
//     if(page) params.append("page", page);

//     const res = await axiosInstance.get(`/product?${params.toString()}`)

//     return res.data;

//   } catch (error) {
//     return thunkAPI.rejectWithValue(error.response.data.message || "Failed to fetch products.");
//   }

// } );

// export const fetchProductDetails = createAsyncThunk("product/singleProduct",
//   async(id, thunkAPI) => {
//     try {
//       const res = await axiosInstance.get(`/product/singleProduct/${id}`);
//       return res.data.product;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response.data.message || "Failed to fetch product detail.")
//     }
//   });


  
// export const postReview = createAsyncThunk("product/post-review",
//   async({productId, review}, thunkAPI) => {
//     try {
//       const res = await axiosInstance.put(`/product/post-new/review/${productId}`, review);
//       toast.success(res.data.message);
//       return res.data.review;
//     } catch (error) {
//       toast.error(error.response.data.message || "Failed to post review");
//       return thunkAPI.rejectWithValue(error.response.data.message || "Failed to post review.")
//     }
//   });

//   export const deleteReview = createAsyncThunk("product/delete/review",
//   async({productId, reviewId}, thunkAPI) => {
//     try {
//       const res = await axiosInstance.delete(`/product/delete/review/${productId}`);
//       toast.success(res.data.message);
//       return reviewId
      
//     } catch (error) {
//       toast.error(error.response.data.message || "Failed to delete review");
//       return thunkAPI.rejectWithValue(error.response.data.message || "Failed to delete review.")
//     }
//   });

//   // export const fetchProductWithAI = createAsyncThunk("product/ai-search",
//   // async(id, thunkAPI) => {
//   //   try {
//   //     const res = await axiosInstance.post(`/product/ai-search`, userPrompt);
//   //     thunkAPI.dispatch(toggleAIModal())
//   //     return res.data;
//   //   } catch (error) {
//   //     toast.error(error.response.data.message);
//   //     return thunkAPI.rejectWithValue(error.response.data.message || "Failed to fetch AI Filtered products")
//   //   }
//   // });

//   //AI CODE
//  export const fetchProductWithAI = createAsyncThunk(
//   "product/ai-search",
//   async(userPrompt, thunkAPI) => {
//     try {
//       const res = await axiosInstance.post(
//         `/product/ai-search`,
//         { userPrompt }
//       );

//       return res.data;

//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to fetch AI Filtered products");

//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || "Failed to fetch AI Filtered products"
//       );
//     }
//   }
// );

// // const {authUser} =  useSelector((state) => state.auth);


// const productSlice = createSlice({
//   name: "product",
//   initialState: {
//     loading: false,
//     products: [],
//     productDetails: {},
//     totalProducts: 0,
//     topRatedProducts: [],
//     newProducts: [],
//     aiSearching: false,
//     isReviewDeleting: false,
//     isPostingReview: false,
//     productReviews: [],
//   },
//   extraReducers: (builder) => {
//     builder
//     .addCase(fetchAllProducts.pending, (state) => {
//       state.loading = true;
//     })
//     .addCase(fetchAllProducts.fulfilled, (state, action) => {
//       state.loading = false;
//       state.products = action.payload.products;
//       state.newProducts = action.payload.newProducts;
//       state.topRatedProducts = action.payload.topRatedProducts;
//       state.totalProducts = action.payload.totalProducts;
//     })
//     .addCase(fetchAllProducts.rejected, (state) => {
//       state.loading = false;
//     })

//     .addCase(fetchProductDetails.pending, (state) => {
//       state.loading = true;

//     })

//     // Fixed:

//     .addCase(fetchProductDetails.fulfilled, (state, action) => {
//       state.loading = false;
//       state.productDetails = action.payload;
//       state.productReviews = action.payload.reviews;
      

//     })

//     //AI CODE
//   //   .addCase(fetchProductDetails.fulfilled, (state, action) => {
//   //    state.loading = false;
//   //    state.productDetails = action.payload;
//   //    state.productReviews = action.payload.reviews || [];
//   //  })
//     .addCase(fetchProductDetails.rejected, (state) => {
//       state.loading = false;
//     })
//     .addCase(postReview.pending, (state) => {
//       state.isPostingReview = true;
//     })
//     // .addCase(postReview.fulfilled, (state) => {
//     //   state.isPostingReview = false;
//     //   state.productReviews = [action.payload, ...state.productReviews]
//     // })

//     //AI CODE
//     .addCase(postReview.fulfilled, (state, action) => {
//   state.isPostingReview = false;
//   // state.productReviews = [action.payload, ...state.productReviews];
//   const newReview = action.payload;
//   const existingReviewIndex = state.productReviews.findIndex(rev => rev.reviewer?.id === newReview.user_id)
//   if(existingReviewIndex !== -1){
//     state.productReviews[existingReviewIndex].rating = Number(newReview.rating)
//     state.productReviews[existingReviewIndex].comment = newReview.comment
//   }else{
//     state.productReviews = [
//       {
//         ...newReview,
//         reviewer: {
//           id: state.authUser?.id,
//           name: authUser?.name,
//           avatar: authUser?.avatar?.url
//         }
//       }
//     ]
//   }

// })
//     .addCase(postReview.rejected, (state) => {
//       state.isPostingReview = false;
//     })


//     .addCase(deleteReview.pending, (state) => {
//       state.isReviewDeleting = true;
//     })
//     // .addCase(deleteReview.fulfilled, (state) => {
//     //   state.isReviewDeleting = false;
//     //   state.productReviews = state.productReviews.filter(review => review.review_id !== action.payload)
//     // })

//     //AI CODE

//     .addCase(deleteReview.fulfilled, (state, action) => {
//   state.isReviewDeleting = false;
//   state.productReviews = state.productReviews.filter(
//     review => review.review_id !== action.payload
//   );
// })
//     .addCase(deleteReview.rejected, (state) => {
//       state.isReviewDeleting = false;
//     })

//      .addCase(fetchProductWithAI.pending, (state) => {
//       state.aiSearching = true;
//     })
//     // .addCase(fetchProductWithAI.fulfilled, (state, action) => {
//     //   state.aiSearching = false;
//     //   state.products = action.payload.products.length;
//     // })

//     //AI CODE
//     .addCase(fetchProductWithAI.fulfilled, (state, action) => {
//   state.aiSearching = false;
//   state.products = action.payload.products;
// })
//     .addCase(fetchProductWithAI.rejected, (state) => {
//       state.aiSearching = false;
//     })
//   },
// });



// export default productSlice.reducer;






import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

// FETCH ALL PRODUCTS
export const fetchAllProducts = createAsyncThunk(
  "product/fetchAll",
  async ({
    availability = "",
    price = "0-10000",
    category = "",
    ratings = "",
    search = "",
    page = 1,
  } = {}, thunkAPI) => {
    try {
      const params = new URLSearchParams();

      if (category) params.append("category", category);
      if (price) params.append("price", price);
      if (search) params.append("search", search);
      if (ratings) params.append("ratings", ratings);
      if (availability) params.append("availability", availability);
      if (page) params.append("page", page);

      const res = await axiosInstance.get(
        `/product?${params.toString()}`
      );

      return res.data;

    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch products."
      );
    }
  }
);

// FETCH SINGLE PRODUCT
export const fetchProductDetails = createAsyncThunk(
  "product/singleProduct",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        `/product/singleProduct/${id}`
      );

      return res.data.product;

    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        "Failed to fetch product detail."
      );
    }
  }
);

// POST PRODUCT REVIEW
export const postReview = createAsyncThunk(
  "product/post-review",
  async ({ productId, review }, thunkAPI) => {
    try {
      const res = await axiosInstance.put(
        `/product/post-new/review/${productId}`,
        review
      );

      const authUser = thunkAPI.getState()?.auth?.authUser;

      toast.success(res.data.message);

      return {
        review: res.data.review,
        product: res.data.product,
        authUser,
      };

    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to post review.";

      toast.error(message);

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// DELETE PRODUCT REVIEW
export const deleteReview = createAsyncThunk(
  "product/delete/review",
  async ({ productId, reviewId }, thunkAPI) => {
    try {
      const res = await axiosInstance.delete(
        `/product/delete/review/${productId}`
      );

      toast.success(res.data.message);

      return {
        reviewId,
        product: res.data.product,
      };

    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to delete review.";

      toast.error(message);

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// AI PRODUCT SEARCH
export const fetchProductWithAI = createAsyncThunk(
  "product/ai-search",
  async (userPrompt, thunkAPI) => {
    try {
      const res = await axiosInstance.post(
        `/product/ai-search`,
        { userPrompt }
      );

      return res.data;

    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Failed to fetch AI filtered products.";

      toast.error(message);

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// PRODUCT SLICE
const productSlice = createSlice({
  name: "product",

  initialState: {
    loading: false,
    products: [],
    productDetails: {},
    totalProducts: 0,
    topRatedProducts: [],
    newProducts: [],
    aiSearching: false,
    isReviewDeleting: false,
    isPostingReview: false,
    productReviews: [],
  },

  extraReducers: (builder) => {
    builder

      // FETCH ALL PRODUCTS
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products || [];
        state.newProducts = action.payload.newProducts || [];
        state.topRatedProducts = action.payload.topRatedProducts || [];
        state.totalProducts = action.payload.totalProducts || 0;
      })

      .addCase(fetchAllProducts.rejected, (state) => {
        state.loading = false;
      })

      // FETCH SINGLE PRODUCT
      .addCase(fetchProductDetails.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.productDetails = action.payload || {};
        state.productReviews = action.payload?.reviews || [];
      })

      .addCase(fetchProductDetails.rejected, (state) => {
        state.loading = false;
      })

      // POST REVIEW PENDING
      .addCase(postReview.pending, (state) => {
        state.isPostingReview = true;
      })

      // POST REVIEW SUCCESS
      .addCase(postReview.fulfilled, (state, action) => {
        state.isPostingReview = false;

        const { review: newReview, product, authUser } =
          action.payload;

        if (!newReview) return;

        const userId = newReview.user_id || authUser?.id;
        const reviewId = newReview.id || newReview.review_id;

        const formattedReview = {
          ...newReview,
          review_id: reviewId,
          reviewer: {
            id: userId,
            name: authUser?.name || "Customer",
            avatar:
              authUser?.avatar?.url ||
              authUser?.avatar ||
              null,
          },
        };

        const existingReviewIndex = state.productReviews.findIndex(
          (rev) =>
            (rev.reviewer?.id || rev.user_id) === userId
        );

        if (existingReviewIndex !== -1) {
          state.productReviews[existingReviewIndex] =
            formattedReview;
        } else {
          state.productReviews.unshift(formattedReview);
        }

        state.productDetails.reviews = state.productReviews;

        if (product) {
          state.productDetails.ratings = product.ratings;
        }
      })

      .addCase(postReview.rejected, (state) => {
        state.isPostingReview = false;
      })

      // DELETE REVIEW PENDING
      .addCase(deleteReview.pending, (state) => {
        state.isReviewDeleting = true;
      })

      // DELETE REVIEW SUCCESS
      .addCase(deleteReview.fulfilled, (state, action) => {
        state.isReviewDeleting = false;

        const { reviewId, product } = action.payload;

        state.productReviews = state.productReviews.filter(
          (review) =>
            review.review_id !== reviewId &&
            review.id !== reviewId
        );

        state.productDetails.reviews = state.productReviews;

        if (product) {
          state.productDetails.ratings = product.ratings;
        }
      })

      .addCase(deleteReview.rejected, (state) => {
        state.isReviewDeleting = false;
      })

      // AI SEARCH PENDING
      .addCase(fetchProductWithAI.pending, (state) => {
        state.aiSearching = true;
      })

      // AI SEARCH SUCCESS
      .addCase(fetchProductWithAI.fulfilled, (state, action) => {
        state.aiSearching = false;
        state.products = action.payload.products || [];
      })

      .addCase(fetchProductWithAI.rejected, (state) => {
        state.aiSearching = false;
      });
  },
});

export default productSlice.reducer;
