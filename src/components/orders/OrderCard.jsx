import { FaCheckDouble, FaCircle, FaClock, FaUtensils } from "react-icons/fa";
import { formatDate, formatDateTime, getAvatarName } from "../../utils";

const statusConfig = {
  Pending: {
    textColor: "text-yellow-500",
    bgColor: "bg-[#4a3f2e]",
    icon: <FaClock className="inline mr-2" />,
    dotColor: "text-yellow-500",
    subtext: "Waiting to be prepared",
  },
  "In Progress": {
    textColor: "text-orange-400",
    bgColor: "bg-[#4a3a2e]",
    icon: <FaUtensils className="inline mr-2" />,
    dotColor: "text-orange-400",
    subtext: "Being prepared",
  },
  Ready: {
    textColor: "text-blue-400",
    bgColor: "bg-[#2e3f4a]",
    icon: <FaCircle className="inline mr-2" />,
    dotColor: "text-blue-400",
    subtext: "Ready to serve",
  },
  Complete: {
    textColor: "text-green-600",
    bgColor: "bg-[#2e4a40]",
    icon: <FaCheckDouble className="inline mr-2" />,
    dotColor: "text-green-600",
    subtext: "Order completed",
  },
};

const OrderCard = ({ name, order }) => {
  const config = statusConfig[order.orderStatus] || statusConfig.Pending;
  return (
    <div className="w-125 bg-[#262626] p-4 rounded-lg mb-4">
      <div className="flex items-center gap-5">
        <button className="bg-[#f6b100] p-3 text-xl font-bold rounded-lg">
          {getAvatarName(order.customerDetails.name)}
        </button>
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col items-start gap-1">
            <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">
              {name}
            </h1>
            <p className="text-[#ababab] text-sm">
              #{order.table.tableNo} /{" "}
              {order.table.tableNo ? "Dine in" : "Takeaway"}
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
        <p className="text-[#f5f5f5] text-lg font-semibold">BD {order.bills.totalWithTax}</p>
      </div>
    </div>
  );
};

export default OrderCard;
