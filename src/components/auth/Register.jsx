import { useState } from "react";
import { useForm } from "react-hook-form";
import { signUp } from "../../https";
import { useMutation } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";

const Register = ({ setIsRegister }) => {
  const { register, handleSubmit } = useForm();
  const [userRole, setUserRole] = useState("");

  const onSubmit = (data) => {
    data.role = userRole;
    registerMutation.mutate(data);
  };

  const registerMutation = useMutation({
    mutationFn: (reqData) => signUp(reqData),
    onSuccess: (res) => {
      const { data } = res;
      enqueueSnackbar(data.message, { variant: "success" });

      setTimeout(() => {
        setIsRegister(false);
      }, 1500);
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
          <label className="block text-[#ababab] mb-2 text-sm font-medium">
            Employee Name
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              type="text"
              placeholder="Enter employee name"
              className="bg-transparent flex-1 text-white focus:outline-none"
              {...register("name", { required: true })}
            />
          </div>
        </div>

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
            Employee Phone
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
            <input
              type="text"
              placeholder="Enter employee phone"
              className="bg-transparent flex-1 text-white focus:outline-none"
              {...register("phone", { required: true })}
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

        <div>
          <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
            choose your role
          </label>
          <div className="flex items-center gap-3 mt-4">
            {["Waiter", "Cashire", "Admin"].map((role) => {
              return (
                <button
                  onClick={() => setUserRole(role)}
                  key={role}
                  type="button"
                  className={`bg-[#1f1f1f] px-4 py-3 w-full rounded-lg text-[#ababab] ${userRole === role ? "bg-indigo-700" : ""}`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        <button className="w-full mt-6 py-3 rounded-lg text-lg bg-yellow-500 text-gray-900">
          Sign up
        </button>
      </form>
    </div>
  );
};

export default Register;
