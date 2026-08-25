import { Navigate, Route, Routes, useLocation } from "react-router";
import { Auth, Dashboard, Home, Menu, Orders, Tables } from "./pages";
import Headers from "./components/shared/Headers";
import { useSelector } from "react-redux";
import useLoadData from "./hooks/useLoadData";
import FullScreenLoader from "./components/shared/FullScreenLoader";
import ProtectedRoutes from "./components/shared/ProtectedRoute";

export const App = () => {
  const location = useLocation();
  const isLoading = useLoadData();
  const hideHeaderRoutes = ["/auth"];
  const { isAuth } = useSelector((state) => state.user);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  return (
    <>
      {!hideHeaderRoutes.includes(location.pathname) && <Headers />}
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoutes>
              <Home />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/auth"
          element={isAuth ? <Navigate to={"/"} /> : <Auth />}
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoutes>
              <Orders />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/tables"
          element={
            <ProtectedRoutes>
              <Tables />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/menu"
          element={
            <ProtectedRoutes>
              <Menu />
            </ProtectedRoutes>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes>
              <Dashboard />
            </ProtectedRoutes>
          }
        />
        <Route path="*" element={<div>404 - Not Found</div>} />
      </Routes>
    </>
  );
};
