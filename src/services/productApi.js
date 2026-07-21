// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  // baseQuery: fetchBaseQuery({ baseUrl: 'https://mangodb-5.onrender.com/' }),
  endpoints: (builder) => ({
    // get all data 
    getProduct: builder.query({
      // query: () => `products`,
      query: () => `product`,
    }),

    // get single data 
    getSingleProduct: builder.query({
      query: (id) => `products/${id}`,
    }),

    // get single data 
    getProductByCategory: builder.query({
      query: (id) => `products/category/${id}`,
    }),


    getSearchProduct: builder.query({
      query: (search) => `products/search${search}`,
    }),

    // add product 
    postProduct: builder.mutation({
      query: (formData) => ({
        url:`products/add`,
        method:'POST',
        body:formData
      }),
    }),



  }),
})

export const { useGetProductQuery, useGetSingleProductQuery,useGetProductByCategoryQuery, useGetSearchProductQuery, usePostProductMutation } = productApi