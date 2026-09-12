import {
  keepPreviousData,
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { IoMdClose } from "react-icons/io";
import { enqueueSnackbar } from "notistack";
import { addItem, getCategories, updateItem } from "../../https";
import { roundToThree } from "../../utils";
import { useEffect } from "react";

const AddItemModal = ({ setIsItemModalOpen, itemData, setItemData }) => {
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset } = useForm();
  const handleCloseModal = () => {
    setItemData(null);
    setIsItemModalOpen(false);
  };

  const {
    data: categories,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData, // Keeps old data on screen while fetching new data to avoid loading screens
  });

  const onSubmit = (data) => {
    if (data.name.length <= 3) {
      enqueueSnackbar("Please enter a valid category name!", {
        variant: "warning",
      });
      return;
    }
    data.price = roundToThree(data.price);

    if (itemData) {
      updateItemMutation.mutate(data);
    } else {
      addItemMutation.mutate(data);
    }
  };

  const addItemMutation = useMutation({
    mutationFn: (data) => addItem(data),
    onSuccess: (res) => {
      const { data } = res;
      // Force reruns of all queries matching ['items']
      queryClient.invalidateQueries({ queryKey: ["items"] });
      enqueueSnackbar(data.message, { variant: "success" });
      handleCloseModal();
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: (data) => updateItem(itemData._id, data),
    onSuccess: (res) => {
      const { data } = res;
      // Force reruns of all queries matching ['items']
      queryClient.invalidateQueries({ queryKey: ["items"] });
      enqueueSnackbar(data.message, { variant: "success" });
      handleCloseModal();
    },
  });

  useEffect(() => {
    if (itemData) {
      reset({
        ...itemData,
      });
    }
  }, [itemData]);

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
            {itemData ? "Update" : "New"} Item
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
              Name
            </label>
            <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
              <input
                type="text"
                className="bg-transparent flex-1 text-white focus:outline-none"
                {...register("name", { required: true })}
              />
            </div>
          </div>

          <div>
            <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
              Price
            </label>
            <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
              <input
                type="number"
                step="0.001"
                className="bg-transparent flex-1 text-white focus:outline-none"
                {...register("price", { required: true })}
              />
            </div>
          </div>

          <div>
            <label className="block text-[#ababab] mb-2 mt-3 text-sm font-medium">
              Category
            </label>
            <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]">
              <select
                className="bg-transparent flex-1 text-white focus:outline-none"
                {...register("categoryId", { required: true })}
              >
                <option value="" disabled={true}>
                  Select Category
                </option>

                {categories?.map((category) => {
                  return (
                    <option value={category._id} key={category._id}>
                      {category.name}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <button className="w-full py-3 rounded-lg text-lg bg-yellow-500 text-gray-900">
            {itemData ? "Update Item" : "Add Item"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AddItemModal;
