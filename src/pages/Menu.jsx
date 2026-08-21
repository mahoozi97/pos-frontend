import MenuContainer from "../components/menu/MenuContainer";
import BackButton from "../components/shared/BackButton";
import BottomNav from "../components/shared/BottomNav";
import { MdRestaurantMenu } from "react-icons/md";

const Menu = () => {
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
                  Cutomer name
                </h1>
                <p className="text-xs text-[#ababab] font-medium">table 2</p>
              </div>
            </div>
          </div>
        </div>

        <MenuContainer />
      </div>
      {/* Right Div */}
      <div className="flex-1 bg-blue-500"></div>
      <BottomNav />
    </section>
  );
};

export default Menu;
