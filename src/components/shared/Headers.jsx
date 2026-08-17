import { FaBell, FaCircle, FaSearch } from "react-icons/fa";
import logo from "../../assets/images/logo.png";

const Headers = () => {
  return (
    <header className="flex justify-between items-center flex-wrap gap-y-4 py-4 px-4 md:px-8 bg-[#1a1a1a]">
      {/* LOGO */}
      <div className="flex items-center gap-2">
        <img src={logo} className="h-8 w-8" alt="restro logo" />
        <h1 className="text-lg font-semibold text-[#f5f5f5]">Restro</h1>
      </div>

      {/* SEARCH */}
      <div className="flex items-center gap-4 bg-[#1f1f1f] rounded-[20px] px-5 py-2 w-full order-last md:order-0 md:flex-1 lg:flex-none lg:w-125 mx-0 md:mx-4">
        <FaSearch className="text-[#f5f5f5] shrink-0" />
        <input
          type="text"
          placeholder="Search"
          className="bg-[#1f1f1f] outline-none text-[#f5f5f5] rounded-md w-full"
        />
      </div>

      {/* LOGGED USER DETAILS */}
      <div className="flex items-center gap-4">
        <div className="bg-[#1f1f1f] rounded-[15px] p-3 cursor-pointer">
          <FaBell className="text-[#f5f5f5] text-2xl" />
        </div>
        <div className="flex items-center gap-3 cursor-pointer">
          <FaCircle className="text-[#f5f5f5] text-4xl" />
          <div className="hidden sm:flex flex-col items-start">
            <h1 className="text-md text-[#f5f5f5] font-semibold">Ali</h1>
            <p className="text-xs text-[#ababab] font-medium">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Headers;
