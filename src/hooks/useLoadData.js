import { useEffect, useState } from "react";
import { getUserData } from "../https";
import { removeUser, setUser } from "../redux/slices/userSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

const useLoadData = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLaoding, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await getUserData();
        const { _id, name, email, phone, role } = data.data;
        dispatch(setUser({ _id, name, email, phone, role }));
      } catch (error) {
        dispatch(removeUser());
        navigate("/auth");
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [dispatch, navigate]);

  return isLaoding;
};

export default useLoadData;

// USEQUERY WAY (IF NEEDED)

// import { useEffect } from "react";
// import { useQuery } from "@tanstack/react-query";
// import { getUserData } from "../https";
// import { removeUser, setUser } from "../redux/slices/userSlice";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router";

// const useLoadData = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   // 1. Fetch data with React Query
//   const {
//     data: response,
//     isLoading,
//     isError,
//     isSuccess,
//     error,
//   } = useQuery({
//     queryKey: ["authUser"],
//     queryFn: getUserData,
//     retry: false, // Important: Don't retry if the user is unauthorized (401)
//   });

//   // 2. Handle Success (Sync with Redux)
//   useEffect(() => {
//     if (isSuccess && response) {
//       // response.data contains the backend payload
//       const { _id, name, email, phone, role } = response.data.data;
//       dispatch(setUser({ _id, name, email, phone, role }));
//     }
//   }, [isSuccess, response, dispatch]);

//   // 3. Handle Error (Logout and Redirect)
//   useEffect(() => {
//     if (isError) {
//       console.log(error);
//       dispatch(removeUser());
//       navigate("/auth");
//     }
//   }, [isError, error, dispatch, navigate]);

//   // React Query provides isLoading automatically!
//   return isLoading;
// };

// export default useLoadData;
