import { apiSlice } from './apiSlice';
import { PRIME_URL } from '../constants';

export const primeMembershipApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPrimeMembership: builder.mutation({
      query: (data) => ({
        url: PRIME_URL,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Prime'],
    }),

    getMyPrimeMembership: builder.query({
      query: () => ({
        url: `${PRIME_URL}/me`,
      }),
      providesTags: ['Prime'],
    }),

    updateMyPrimeMembership: builder.mutation({
      query: (data) => ({
        url: `${PRIME_URL}/me`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Prime'],
    }),

    deleteMyPrimeMembership: builder.mutation({
      query: () => ({
        url: `${PRIME_URL}/me`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Prime'],
    }),

    getAllPrimeMemberships: builder.query({
      query: () => ({
        url: PRIME_URL,
      }),
      providesTags: ['Prime'],
    }),

    adminCreatePrimeMembership: builder.mutation({
      query: (data) => ({
        url: `${PRIME_URL}/admin`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Prime'],
    }),

    updatePrimeMembership: builder.mutation({
      query: (data) => ({
        url: `${PRIME_URL}/${data.id}`,
        method: 'PUT',
        body: { status: data.status },
      }),
      invalidatesTags: ['Prime'],
    }),

    deletePrimeMembership: builder.mutation({
      query: (id) => ({
        url: `${PRIME_URL}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Prime'],
    }),
  }),
});

export const {
  useCreatePrimeMembershipMutation,
  useGetMyPrimeMembershipQuery,
  useUpdateMyPrimeMembershipMutation,
  useDeleteMyPrimeMembershipMutation,
  useGetAllPrimeMembershipsQuery,
  useAdminCreatePrimeMembershipMutation,
  useUpdatePrimeMembershipMutation,
  useDeletePrimeMembershipMutation,
} = primeMembershipApiSlice;
