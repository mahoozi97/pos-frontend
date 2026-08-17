import { Route, Router, Routes } from "react-router";
import { Auth, Home, Orders } from "./pages";
import Headers from "./components/shared/Headers";

export const App = () => {
  return (
    <>
      <Headers />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </>
  );
};
