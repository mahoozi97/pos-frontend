import { FaCircle } from "react-icons/fa";
import { formatDateTime, getAvatarName } from "../../utils";
import { statusConfig } from "../../utils/orderStatusConfig.jsx";

const OrderCard = ({ order, setOrderInfo, setShowInvoice }) => {
  const config = statusConfig[order.orderStatus] || statusConfig.Pending;
  return (
    <div
      className="w-125 bg-[#262626] p-4 rounded-lg mb-4 cursor-pointer"
      onClick={() => {
        setOrderInfo(order);
        setShowInvoice(true);
      }}
    >
      <div className="flex items-center gap-5">
        <button className="bg-[#f6b100] p-3 text-xl font-bold rounded-lg">
          {getAvatarName(order.customerDetails.name)}
        </button>
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-start gap-1">
            <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">
              {order.customerDetails.name}
            </h1>
            <p className="text-[#ababab] text-sm">
              #{Math.floor(new Date(order.createdAt).getTime())} /{" "}
              {order.table.tableNo ? "Dine in" : "Takeaway"}
            </p>
            <p className="text-[#ababab] text-sm">
              Table {"->"} {order.table.tableNo}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <p
              className={`${config.textColor} ${config.bgColor} px-2 py-1 rounded-lg`}
            >
              {config.icon} {order.orderStatus}
            </p>
            <p className="text-[#ababab] text-sm">
              <FaCircle className={`inline mr-2 ${config.dotColor}`} />{" "}
              {config.subtext}
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mt-4 text-[#ababab]">
        <p>{formatDateTime(order.createdAt)}</p>
        <p>
          {order.items.length} {order.items.length <= 1 ? "item" : "items"}
        </p>
      </div>
      <hr className="w-full mt-4 text-[#ababab]" />
      <div className="flex items-center justify-between mt-4">
        <h1 className="text-[#f5f5f5] text-lg font-semibold">Total</h1>
        <p className="text-[#f5f5f5] text-lg font-semibold">
          BD {order.bills.totalWithTax}
        </p>
      </div>
    </div>
  );
};

export default OrderCard;
