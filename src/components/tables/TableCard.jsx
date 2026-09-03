import { useNavigate } from "react-router";
import { getAvatarName, getRandomBG } from "../../utils";
import { useDispatch } from "react-redux";
import { updateTable } from "../../redux/slices/customerSlice";
import { FaLongArrowAltRight } from "react-icons/fa";

const TableCard = ({ id, tableNo, status, initials, seats }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleClick = () => {
    if (status === "Booked" || status === "Pending") return;
    // update customer data in store
    const table = { tableId: id, tableNo: tableNo };
    dispatch(updateTable({ table }));
    navigate("/menu");
  };
  return (
    <div
      onClick={handleClick}
      className="w-75 hover:bg-[#2c2c2c] bg-[#262626] p-4 rounded-lg mb-4 cursor-pointer"
    >
      <div className="flex items-center justify-between px-1">
        <h1 className="text-[#f5f5f5] text-xl font-semibold">
          Table{" "}
          <FaLongArrowAltRight
            className="text-[#ababab] ml-2 inline"
            size={15}
          />{" "}
          {tableNo}
        </h1>
        <p
          className={`${status === "Booked" ? "text-green-600 bg-[#2e4a40]" : status === "Pending" ? "bg-[#025cca] text-[#f1f1f1]" : "bg-[#664a04] text-white"} px-2 py-1 rounded-lg`}
        >
          {status}
        </p>
      </div>
      <div className="flex items-center justify-center mt-5 mb-9">
        <h1
          className={`${initials ? getRandomBG() : "bg-[#1f1f1f]"} text-white rounded-full p-5 text-xl`}
        >
          {getAvatarName(initials) || "N/A"}
        </h1>
      </div>
      <p className="text-[#ababab] text-xs">
        Seats: <span className="text-[#f5f5f5]">{seats}</span>
      </p>
    </div>
  );
};

export default TableCard;
