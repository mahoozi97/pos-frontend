import { GrRadialSelected } from "react-icons/gr";
import { menus } from "../../constant";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { addItems } from "../../redux/slices/cartSlice";
import { useDispatch } from "react-redux";

const MenuContainer = () => {
  const [selected, setSelected] = useState(menus[0]);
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
    if (item.id !== itemId) return;
    if (itemCount === 0) return;
    const { name, price } = item;
    const newObj = {
      // id: new Date(),
      name,
      pricePerQuantity: price,
      quantity: itemCount,
      price: price * itemCount,
    };

    dispatch(addItems(newObj));
    setItemCount(0);
  };

  return (
    <>
      <div className="grid grid-cols-4 gap-4 px-10 py-4 w-full">
        {menus.map((menu) => {
          return (
            <div
              key={menu.id}
              className="flex flex-col items-center justify-between p-4 rounded-lg h-25 cursor-pointer"
              style={{ backgroundColor: menu.bgColor }}
              onClick={() => {
                setSelected(menu);
                setItemId(0);
                setItemCount(0);
              }}
            >
              <div className="flex items-center justify-between w-full">
                <h1 className="text-[#f5f5f5] text-lg font-semibold">
                  {menu.icon} {menu.name}
                </h1>
                {selected.id === menu.id && (
                  <GrRadialSelected className="text-white" size={20} />
                )}
              </div>
              <p className="text-[#ababab] text-sm font-semibold">
                {menu.items.length} Items
              </p>
            </div>
          );
        })}
      </div>

      <hr className="border-[#2a2a2a] border-t-2 mt-4" />

      <div className="grid grid-cols-4 gap-4 px-10 py-4 w-full mb-20">
        {selected?.items.map((item) => {
          return (
            <div
              key={item.id}
              className="flex flex-col items-start justify-between p-4 rounded-lg h-30 cursor-pointer bg-[#1a1a1a] hover:bg-[#2a2a2a]"
            >
              <div className="flex items-center justify-between w-full mb-2">
                <h1 className="text-[#f5f5f5] text-md font-semibold">
                  {item.name}
                </h1>
                <button
                  onClick={() => handleAddToCart(item)}
                  className="bg-[#2e4a40] text-[#02ca3a] p-2 rounded-lg"
                >
                  <FaShoppingCart size={20} />
                </button>
              </div>
              <div className="flex items-center justify-between w-full">
                <p className="text-[#f5f5f5] text-lg font-bold">
                  BD {item.price}
                </p>
                <div className="flex items-center justify-between bg-[#1f1f1f] px-4 py-3 rounded-lg gap-3">
                  <button
                    onClick={() => decrement(item.id)}
                    className="text-yellow-500 text-xl"
                  >
                    &minus;
                  </button>
                  <span className="text-white">
                    {item.id === itemId ? itemCount : "0"}
                  </span>
                  <button
                    onClick={() => increment(item.id)}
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
