import MenuContainer from "../components/menu/MenuContainer";
import BackButton from "../components/shared/BackButton";
import BottomNav from "../components/shared/BottomNav";
import { MdRestaurantMenu } from "react-icons/md";
import CustomerInfo from "../components/menu/CustomerInfo";
import CartInfo from "../components/menu/CartInfo";
import Bill from "../components/menu/Bill";
import { useSelector } from "react-redux";

const Menu = () => {
  // get customer data from store by slice name
  const customerData = useSelector((state) => state.customer);
  return (
    // h-[calc(100vh-5rem)]
    <section className="bg-[#1f1f1f]   overflow-hidden flex gap-3">
      {/* Left Div */}
      <div className="flex-4">
        <div className="flex items-center justify-between px-10 py-4 shrink-0">
          <div className="flex items-center gap-4">
            <BackButton />
            <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wider">
              Orders
            </h1>
          </div>
          <div className="flex items-center justify-around gap-4">
            <div className="flex items-center gap-3 cursor-pointer">
              <MdRestaurantMenu className="text-[#f5f5f5] text-4xl" />
              <div className="hidden sm:flex flex-col items-start">
                <h1 className="text-md text-[#f5f5f5] font-semibold">
                  {customerData.name || "Customer Name"}
                </h1>
                <p className="text-xs text-[#ababab] font-medium">
                  Table No.: {customerData.table?.tableNo || "N/A"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <MenuContainer />
      </div>
      {/* Right Div */}
      <div className="flex-1 bg-[#1a1a1a] mt-4 mr-3 h-210 rounded-lg pt-2 mb-50">
        {/* Customer Info */}
        <CustomerInfo />
        <hr className="border-[#2a2a2a] border-t-2" />
        {/* Cart Items */}
        <CartInfo />
        <hr className="border-[#2a2a2a] border-t-2" />
        {/* Bills */}
        <Bill />
      </div>
      <BottomNav />
    </section>
  );
};

export default Menu;
