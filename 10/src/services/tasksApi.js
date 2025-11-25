import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// BEGIN (write your solution here)
export const tasksApi = createApi({
  reducerPath: 'tasks',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/tasks',
  }),
  tagTypes: ['Tasks'],
  endpoints: (builder) => ({
    getTasks: builder.query({
      query: () => '',
      providesTags: ['Tasks'],
    }),

    addTask: builder.mutation({
      query: (task) => {
        const body = { ...task };

        return {
          method: 'POST',
          body,
        };
      },
      invalidatesTags: ['Tasks'],
    }),

    deleteTask: builder.mutation({
      query: (id) => ({
        url: id,          
        method: 'DELETE',
      }),
      invalidatesTags: ['Tasks'],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useAddTaskMutation,
  useDeleteTaskMutation,
} = tasksApi;

// END
