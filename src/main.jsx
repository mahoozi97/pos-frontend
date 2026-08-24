import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import store from "./redux/store";
// 1. notistack: Wraps the entire app to allow showing popup notifications (toasts) from anywhere.
// customization ->  https://notistack.com/features/customization
import { SnackbarProvider } from "notistack";

// 2. React Query: Manages fetching API data, handling loading/error states, and caching.
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Keeps data fresh in the cache for 30 seconds to prevent unnecessary server requests.
      staleTime: 30000,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <SnackbarProvider autoHideDuration={3000}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QueryClientProvider>
      </SnackbarProvider>
    </Provider>
  </StrictMode>,
);
