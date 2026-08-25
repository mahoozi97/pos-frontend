// notistack: Wraps the entire app to allow showing popup notifications (toasts) from anywhere.
import { enqueueSnackbar } from "notistack";

// 2. React Query: Manages fetching API data, handling loading/error states, and caching.
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient({
  // 1. Hook Rules (Your existing code)
  defaultOptions: {
    queries: {
      staleTime: 30000,
    },
  },

  // 2. Global Error Listener for Data Fetching (GET requests / useQuery)
  queryCache: new QueryCache({
    onError: (error) => {
      const errorMessage =
        error?.response?.data?.message || error?.message || "An error occurred";
      enqueueSnackbar(errorMessage, { variant: "error" });
    },
  }),

  // 3. BONUS: Global Error Listener for Data Modifying (POST/PUT/DELETE requests / useMutation)
  mutationCache: new MutationCache({
    onError: (error) => {
      const errorMessage =
        error?.response?.data?.message || error?.message || "Action failed";
      enqueueSnackbar(errorMessage, { variant: "error" });
    },
  }),
});

export default queryClient;


// 🚀 This tells the global cache to IGNORE this specific error
//  useQuery({....
//     .........
//     .........
//     showGlobalError: false,
//   }
// });