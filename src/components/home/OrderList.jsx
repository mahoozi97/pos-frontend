import { getAvatarName } from "../../utils";
import { statusConfig } from "../../utils/orderStatusConfig.jsx";

const OrderList = ({ order, setOrderInfo, setShowInvoice }) => {
  const config = statusConfig[order.orderStatus] || statusConfig.Pending;
  return (
    <div
      className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-5 mb-3 cursor-pointer"
      onClick={() => {
        setOrderInfo(order);
        setShowInvoice(true);
      }}
    >
      <button className="bg-[#f6b100] p-3 text-xl font-bold rounded-lg shrink-0">
        {getAvatarName(order.customerDetails.name)}
      </button>

      <div className="flex flex-col items-start gap-1 min-w-0">
        <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide truncate w-full">
          {order.customerDetails.name}
        </h1>
        <p className="text-[#ababab] text-sm">
          {order.items.length} {order.items.length <= 1 ? "item" : "items"}
        </p>
      </div>

      <h1 className="text-[#f6b100] font-semibold border border-[#f6b100] rounded-lg p-1 w-27.5 text-center whitespace-nowrap">
        Table No: {order.table?.tableNo}
      </h1>

      <div className="flex flex-col items-end gap-2 w-32.5">
        <p
          className={`${config.textColor} ${config.bgColor} px-2 py-1 rounded-lg whitespace-nowrap w-full text-center`}
        >
          {config.icon} {order.orderStatus}
        </p>
      </div>
    </div>
  );
};

export default OrderList;
