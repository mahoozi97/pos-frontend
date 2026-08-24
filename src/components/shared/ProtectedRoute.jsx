import { useSelector } from "react-redux";

const ProtectedRoutes = ({ children }) => {
  const { isAuth } = useSelector((state) => state.user);
  if (!isAuth) {
    return <Navigate to={"/auth"} />;
  }

  return children;
};

export default ProtectedRoutes;
