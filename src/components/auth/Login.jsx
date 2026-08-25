import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { login } from "../../https";
import { enqueueSnackbar } from "notistack";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/userSlice";
import { useNavigate } from "react-router";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    loginMutation.mutate(data);
  };

  const loginMutation = useMutation({
    mutationFn: (reqData) => login(reqData),
    onSuccess: (res) => {
      const { data } = res;
      const { _id, name, email, phone, role } = data.data;
      dispatch(setUser({ _id, name, email, phone, role }));
      navigate("/");
      enqueueSnackbar(data.message, { variant: "success" });
    },
    onError: (error) => {
      const { response } = error;
      console.log(response.data.message);
      enqueueSnackbar(response.data.message, { variant: "error" });
    },
  });

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
            Employee Email
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              type="email"
              placeholder="Enter employee email"
              className="bg-transparent flex-1 text-white focus:outline-none"
              {...register("email", { required: true })}
            />
          </div>
        </div>

        <div>
          <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
            Password
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              type="password"
              placeholder="Enter password"
              className="bg-transparent flex-1 text-white focus:outline-none"
              {...register("password", { required: true })}
            />
          </div>
        </div>

        <button className="w-full mt-6 py-3 rounded-lg text-lg bg-yellow-500 text-gray-900">
          Sign in
        </button>
      </form>
    </div>
  );
};

export default Login;
