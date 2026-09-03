import { useSelector } from "react-redux";
import { Navigate } from "react-router";

const AdminRoute = ({ children }) => {
  const userData = useSelector((state) => state.user);

  if (userData?.role !== "Admin") {
    return <Navigate to={"/"} replace />;
  }

  return children;
};

export default AdminRoute;
