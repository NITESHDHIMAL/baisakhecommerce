import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const loginApi = createApi({
  reducerPath: 'loginApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
  endpoints: (builder) => ({
    
    // add product 
    login: builder.mutation({
      query: (formData) => ({
        url:`auth/login`,
        method:'POST',
        body:formData
      }),
    }),
  }),
})

export const {useLoginMutation } = loginApi