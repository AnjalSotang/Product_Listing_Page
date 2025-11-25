import React, { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { createBrowserRouter, RouterProvider } from "react-router-dom";



// Lazy load pages
const ProdutListingPage = lazy(() => import("./pages/Product/ProductListing"));
const loadingSpinner = lazy(() => import("./components/Loading"))
const NotFoundPage = lazy(() => import("./components/NotFoundPage"));


// Wrapper to add Suspense to each page individually
const withSuspense = (Component, fallback) => {
  return (
    <Suspense fallback={fallback}>
      <Component />
    </Suspense>
  );
};

const router = createBrowserRouter([
   {
    path: "/",
    element: withSuspense(ProdutListingPage, <loadingSpinner/>),
  },
  {
    path: "*",
    element: withSuspense(NotFoundPage,  <loadingSpinner/>),
  },
]);

function App() {
  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}

export default App;
