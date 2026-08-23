import { Route, Routes, useLocation } from "react-router";
import { Auth, Home, Menu, Orders, Tables } from "./pages";
import Headers from "./components/shared/Headers";

export const App = () => {
  const location = useLocation();
  const hideHeaderRoutes = ["/auth"];
  return (
    <>
      {!hideHeaderRoutes.includes(location.pathname) && <Headers />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/tables" element={<Tables />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="*" element={<div>404 - Not Found</div>} />
      </Routes>
    </>
  );
};
