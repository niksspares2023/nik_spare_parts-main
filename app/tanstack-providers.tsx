"use client";
import {
  isServer,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        // "Fresh time" = 60 seconds
        // For 60s after fetching, data is considered fresh — no re-fetching
        // Prevents: server fetched data → user loads page → browser IMMEDIATELY re-fetches same data (wasteful)

        retry: 3,
        // If a request FAILS, try again up to 3 more times before giving up

        retryDelay: (attemptIndex) =>
          Math.min(1000 * 2 ** attemptIndex, 30_000),
        // HOW LONG to wait between retries (gets longer each time, max 30 seconds):
        // 1st retry → wait 2 seconds
        // 2nd retry → wait 4 seconds
        // 3rd retry → wait 8 seconds
        // (never waits more than 30 seconds)

        refetchOnWindowFocus: true,
        // When user switches tabs and comes back → re-fetch data to check for updates
        // Keeps your UI fresh if data changed while user was away
      },

      mutations: {
        // Rules specifically for CHANGING data (POST/PUT/DELETE requests)

        retry: 1,
        // If saving/deleting something fails, try ONE more time automatically
        // (kept low because retrying a "save" too many times could cause duplicates)
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;
// A variable that lives OUTSIDE of React
// Starts as undefined (empty)
// Will hold ONE shared catalogue for the entire browser session
// Being outside React means it survives re-renders — React can't accidentally delete it

// Decides WHETHER to create a new catalogue or reuse the existing one
function getQueryClient() {
  if (isServer) {
    return makeQueryClient();
    // On the SERVER → always create a BRAND NEW catalogue
    // Why: Server handles requests from MANY users simultaneously
    // If users shared one catalogue, User A could see User B's private data (security risk!)
  }

  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
    // In the BROWSER, first time only → create the catalogue and save it
  }
  return browserQueryClient;
  // In the BROWSER, every time after → return the SAME catalogue (don't create a new one)
}

export function Providers({ children }: { children: React.ReactNode }) {
  // "children" = everything wrapped inside <Providers>...</Providers> in your app
  // React.ReactNode = TypeScript type meaning "any valid React content"

  const queryClient = getQueryClient();
  // Call our smart getter — gets existing catalogue or creates one if needed
  // NOT using useState here on purpose!
  // useState would let React throw away the catalogue during loading screens (Suspense)
  // Our module-level variable above is immune to that

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
