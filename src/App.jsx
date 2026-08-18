import { Route, Router, Routes } from "react-router";
import { Auth, Home, Orders, Tables } from "./pages";
import Headers from "./components/shared/Headers";

export const App = () => {
  return (
    <>
      <Headers />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/tables" element={<Tables />} />
      </Routes>
    </>
  );
};
