import { useState, Fragment } from "react";
import {
  deleteCategory,
  deleteItem,
  getCategories,
  getItems,
} from "../../https";
import Loading from "../shared/Loading";
import { Error } from "../shared/Error";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { formatCurrency } from "../../utils";
import { MdDeleteOutline, MdEdit } from "react-icons/md";
import { closeSnackbar, enqueueSnackbar } from "notistack";
import Button from "@mui/material/Button";

const MenuManager = ({
  setIsItemModalOpen,
  setItemData,
  setIsCategoryModalOpen,
  setCategoryData,
}) => {
  const queryClient = useQueryClient();
  const [selectedCategory, setSelectedCategory] = useState(""); // for filtering

  const {
    data: categories,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData,
  });

  const {
    data: items,
    isLoading: isItemsLoading,
    isError: isItemError,
  } = useQuery({
    queryKey: ["items", selectedCategory],
    queryFn: () => getItems(selectedCategory),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData,
  });

  const handleDeleteItem = (itemId) => {
    if (!itemId) return;
    deleteItemMutation.mutate(itemId);
  };

  const deleteItemMutation = useMutation({
    mutationFn: (itemId) => deleteItem(itemId),
    onSuccess: (res) => {
      const { data } = res;
      // Force reruns of all queries matching ['items']
      queryClient.invalidateQueries({ queryKey: ["items"] });
      enqueueSnackbar(data.message, { variant: "success" });
    },
  });

  const handleDeleteCategory = (categoryId) => {
    if (!categoryId) return;
    deleteCategoryMutation.mutate(categoryId);
    if (selectedCategory === categoryId) {
      setSelectedCategory("");
    }
  };

  const deleteCategoryMutation = useMutation({
    mutationFn: (categoryId) => deleteCategory(categoryId),
    onSuccess: (res) => {
      const { data } = res;
      // Force reruns of all queries matching ['categories']
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      enqueueSnackbar(data.message, { variant: "success" });
    },
  });

  const deleteAlert = (categoryId) => {
    // enqueueSnackbar("Delete category and items list?", { variant: "info" });
    enqueueSnackbar("Delete category and items list?", {
      variant: "default",
      action: (key) => (
        <Fragment>
          <Button
            size="small"
            color="error"
            onClick={() => handleDeleteCategory(categoryId)}
          >
            Delete
          </Button>
          <Button size="small" onClick={() => closeSnackbar(key)}>
            Dismiss
          </Button>
        </Fragment>
      ),
    });
  };

  if (isLoading || isItemsLoading) {
    return <Loading />;
  }

  if (isError || isItemError) {
    return <Error />;
  }
  return (
    <>
      <div className="bg-[#1f1f1f] min-h-screen">
        <div className="flex gap-3 w-full px-10 py-4 overflow-x-auto scrollbar-none whitespace-nowrap">
          <div
            className={`${selectedCategory === "" ? "bg-[#ababab] text-white" : "bg-[#1a1a1a] hover:bg-[#262626]"}  group flex items-center justify-center p-4 rounded-lg w-20 shrink-0 cursor-pointer gap-3 transition-colors`}
            onClick={() => setSelectedCategory("")}
          >
            <h1 className="text-[#f5f5f5] text-[16px] font-semibold">All</h1>
          </div>
          {categories?.map((category) => {
            return (
              <div
                key={category._id}
                onClick={() => setSelectedCategory(category._id)}
                className={`${selectedCategory === category._id ? "bg-[#ababab] text-white" : "bg-[#1a1a1a] hover:bg-[#262626]"}  group flex items-center justify-between p-4 rounded-lg w-fit shrink-0 cursor-pointer gap-3 transition-colors `}
              >
                <h1 className="text-[#f5f5f5] text-[16px] font-semibold">
                  {category.name}
                </h1>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCategoryData(category);
                      setIsCategoryModalOpen(true);
                    }}
                    className="bg-[#2e4a40] text-[#02ca3a] p-2 rounded-lg"
                  >
                    <MdEdit size={15} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteAlert(category._id);
                    }}
                    className="bg-red-100 text-red-600 p-2 rounded-lg"
                  >
                    <MdDeleteOutline size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <hr className="border-[#2a2a2a] border-t-5 mt-4" />

        <div className="grid grid-cols-4 gap-4 px-10 py-4 w-full">
          {items?.map((item) => {
            return (
              <div
                key={item._id}
                className="flex flex-col items-start justify-between p-4 rounded-lg h-auto cursor-pointer bg-[#1a1a1a] hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <h1 className="text-[#f5f5f5] font-semibold">{item.name}</h1>
                  <button
                    onClick={() => {
                      setIsItemModalOpen(true);
                      setItemData(item);
                    }}
                    className="bg-[#2e4a40] text-[#02ca3a] p-2 rounded-lg"
                  >
                    <MdEdit size={20} />
                  </button>
                </div>
                <div className="flex items-center justify-between w-full">
                  <p className="text-[#f5f5f5] text-[15px] font-bold">
                    BD {formatCurrency(item.price)}
                  </p>

                  <button
                    onClick={() => {
                      handleDeleteItem(item._id);
                    }}
                    className="bg-red-100 text-red-600 p-2 rounded-lg"
                  >
                    <MdDeleteOutline size={20} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MenuManager;
