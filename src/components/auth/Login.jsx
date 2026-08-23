import { useForm } from "react-hook-form";

const Login = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    // API
  };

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
