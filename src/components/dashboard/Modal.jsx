import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { IoMdClose } from "react-icons/io";
import { addTable } from "../../https";
import { enqueueSnackbar } from "notistack";

const Modal = ({ setIsTableModalOpen }) => {
  const { register, handleSubmit } = useForm();
  const handleCloseModal = () => {
    setIsTableModalOpen(false);
  };

  const onSubmit = (data) => {
    addTableMutation.mutate(data);
  };

  const addTableMutation = useMutation({
    mutationFn: (reqData) => addTable(reqData),
    onSuccess: (res) => {
      const { data } = res;
      enqueueSnackbar(data.message, { variant: "success" });
      handleCloseModal();
    },
    onError: (error) => {
      const { response } = error;
      console.log(response);
      enqueueSnackbar(response.data.message, { variant: "error" });
    },
  });

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="bg-[#262626] p-6 rounded-lg shadow-lg w-96"
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[#f5f5f5] text-xl font-semibold]">Add Table</h2>
          <button
            onClick={handleCloseModal}
            className="text-[#f5f5f5] hover:text-red-500"
          >
            <IoMdClose size={24} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-10">
          <div>
            <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
              Table Number
            </label>
            <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
              <input
                type="number"
                className="bg-transparent flex-1 text-white focus:outline-none"
                {...register("tableNo", { required: true })}
              />
            </div>
          </div>

          <div>
            <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
              Number of Seats
            </label>
            <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
              <input
                type="number"
                className="bg-transparent flex-1 text-white focus:outline-none"
                {...register("seats", { required: true })}
              />
            </div>
          </div>

          <button className="w-full py-3 rounded-lg text-lg bg-yellow-500 text-gray-900">
            Add Table
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Modal;
