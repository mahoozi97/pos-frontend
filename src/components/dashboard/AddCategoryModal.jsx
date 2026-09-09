import { useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { IoMdClose } from "react-icons/io";
import { enqueueSnackbar } from "notistack";
import { addCategory, updateCategory } from "../../https";
import { useEffect } from "react";

const AddCategoryModal = ({
  setIsCategoryModalOpen,
  categoryData,
  setCategoryData,
}) => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm();
  const handleCloseModal = () => {
    setCategoryData(null);
    setIsCategoryModalOpen(false);
  };

  const onSubmit = (data) => {
    if (data.name.length <= 3) {
      enqueueSnackbar("Please enter a valid category name!", {
        variant: "warning",
      });
      return;
    }

    if (categoryData) {
      updateCategoryMutation.mutate(data);
    } else {
      addCategoryMutation.mutate(data);
    }
  };

  const addCategoryMutation = useMutation({
    mutationFn: (data) => addCategory(data),
    onSuccess: (res) => {
      const { data } = res;
      // Force reruns of all queries matching ['categories']
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      enqueueSnackbar(data.message, { variant: "success" });
      handleCloseModal();
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: (data) => updateCategory(categoryData._id, data),
    onSuccess: (res) => {
      const { data } = res;
      // Force reruns of all queries matching ['categories']
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      enqueueSnackbar(data.message, { variant: "success" });
      handleCloseModal();
    },
  });

  useEffect(() => {
    if (categoryData) {
      reset({
        ...categoryData,
      });
    }
  }, [categoryData]);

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
          <h2 className="text-[#f5f5f5] text-xl font-semibold]">
            {categoryData ? "Update Category" : "New Category"}
          </h2>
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
              Category Name
            </label>
            <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
              <input
                type="text"
                className="bg-transparent flex-1 text-white focus:outline-none"
                {...register("name", { required: true })}
              />
            </div>
          </div>

          <button className="w-full py-3 rounded-lg text-lg bg-yellow-500 text-gray-900">
            {categoryData ? "Update Category" : "Add Category"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddCategoryModal;
