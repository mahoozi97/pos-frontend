import { GrRadialSelected } from "react-icons/gr";
import { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { addItems } from "../../redux/slices/cartSlice";
import { useDispatch } from "react-redux";
import { formatCurrency } from "../../utils";
import { getCategories, getItemsByCategory } from "../../https";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Loading from "../shared/Loading";
import { Error } from "../shared/Error";

const MenuContainer = () => {
  const [selected, setSelected] = useState("");
  const [itemCount, setItemCount] = useState(0);
  const [itemId, setItemId] = useState();

  const dispatch = useDispatch();

  const increment = (id) => {
    if (itemId !== id) {
      // If clicking a new item, set its ID and start the count at 1
      setItemId(id);
      setItemCount(1);
    } else {
      // If clicking the same item, just increase it
      setItemCount((prev) => prev + 1);
    }
  };

  const decrement = (id) => {
    if (itemId !== id) {
      // If clicking minus on a new item, do nothing or reset
      setItemId(id);
      setItemCount(0);
    } else {
      setItemCount((prev) => (prev > 0 ? prev - 1 : 0));
    }
  };

  const handleAddToCart = (item) => {
    if (item._id !== itemId) return;
    if (itemCount === 0) return;
    const { _id, name, price } = item;
    const newObj = {
      _id: _id,
      name,
      pricePerQuantity: price,
      quantity: itemCount,
      price: price * itemCount,
    };

    dispatch(addItems(newObj));
    setItemCount(0);
  };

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
    queryKey: ["items", selected?._id],
    queryFn: () => getItemsByCategory(selected._id),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData,
    enabled: !!selected?._id, // enable when selected exist and have an _id
  });

  useEffect(() => {
    if (categories?.length && !selected) {
      setSelected(categories[0]);
    }
  }, [categories]);

  if (isLoading || isItemsLoading) {
    return <Loading />;
  }

  if (isError || isItemError) {
    return <Error />;
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-4 px-10 py-4 w-full">
        {categories?.map((category) => {
          return (
            <div
              key={category._id}
              className="flex flex-col items-center justify-between p-4 rounded-lg h-25 cursor-pointer bg-gray-500"
              // style={{ backgroundColor: category.bgColor }}
              onClick={() => {
                setSelected(category);
                setItemId(0);
                setItemCount(0);
              }}
            >
              <div className="flex items-center justify-between w-full">
                <h1 className="text-[#f5f5f5] text-[16px] font-semibold">
                  {category.name}
                </h1>
                {selected._id === category._id && (
                  <GrRadialSelected className="text-white" size={20} />
                )}
              </div>
              <p className="text-[#ababab] text-sm font-semibold"></p>
            </div>
          );
        })}
      </div>

      <hr className="border-[#2a2a2a] border-t-2 mt-4" />

      <div className="grid grid-cols-4 gap-4 px-10 py-4 w-full mb-20">
        {items?.map((item) => {
          return (
            <div
              key={item._id}
              className="flex flex-col items-start justify-between p-4 rounded-lg h-auto cursor-pointer bg-[#1a1a1a] hover:bg-[#2a2a2a]"
            >
              <div className="flex items-center justify-between w-full mb-2">
                <h1 className="text-[#f5f5f5] font-semibold">{item.name}</h1>
                <button
                  onClick={() => handleAddToCart(item)}
                  className="bg-[#2e4a40] text-[#02ca3a] p-2 rounded-lg"
                >
                  <FaShoppingCart size={20} />
                </button>
              </div>
              <div className="flex items-center justify-between w-full">
                <p className="text-[#f5f5f5] text-[15px] font-bold">
                  BD {formatCurrency(item.price)}
                </p>
                <div className="flex items-center justify-between bg-[#1f1f1f] px-4 py-3 rounded-lg gap-3">
                  <button
                    onClick={() => decrement(item._id)}
                    className="text-yellow-500 text-xl"
                  >
                    &minus;
                  </button>
                  <span className="text-white">
                    {item._id === itemId ? itemCount : "0"}
                  </span>
                  <button
                    onClick={() => increment(item._id)}
                    className="text-yellow-500 text-xl"
                  >
                    &#43;
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default MenuContainer;
