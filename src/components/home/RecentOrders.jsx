import { FaSearch } from "react-icons/fa";
import OrderList from "./OrderList";
import { getOrders } from "../../https";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Invoice from "../invoice/invoice";

const RecentOrders = () => {
  const [showInvoice, setShowInvoice] = useState(false);
  const [orderInfo, setOrderInfo] = useState();

  const {
    data: orders,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: () => getOrders(),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData, // Keeps old data on screen while fetching new data to avoid loading screens
  });

  return (
    <>
      <div className="px-8 mt-6 mb-30">
        <div className="bg-[#1a1a1a] w-full h-112 rounded-lg">
          <div className="flex justify-between items-center px-6 py-4">
            <h1 className="text-[#f5f5f5] text-lg font-semibold tracking-wide">
              Recent Orders
            </h1>
            <a href="" className="text-[#025cca] text-sm font-semibold">
              View all
            </a>
          </div>
          {/* SEARCH */}
          <div className="flex items-center gap-4 bg-[#1f1f1f] rounded-[15px] px-6 py-4 mx-6 ">
            <FaSearch className="text-[#f5f5f5] shrink-0" />
            <input
              type="text"
              placeholder="Search recent orders"
              className="bg-[#1f1f1f] outline-none text-[#f5f5f5] rounded-md w-full"
            />
          </div>
          {/* ORDER LIST */}

          <div className="mt-6 px-6">
            {isLoading ? (
              <p className="flex justify-center col-span-3 text-gray-500">
                Loading Orders...
              </p>
            ) : isError ? (
              <p className="flex justify-center col-span-3 text-gray-500">
                Something went wrong
              </p>
            ) : orders.length === 0 ? (
              <p className="flex justify-center col-span-3 text-gray-500">
                No orders available!
              </p>
            ) : (
              orders.map((order) => (
                <OrderList
                  key={order._id}
                  order={order}
                  setOrderInfo={setOrderInfo}
                  setShowInvoice={setShowInvoice}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {showInvoice && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center overflow-y-auto p-4 py-10">
          <Invoice orderInfo={orderInfo} setShowInvoice={setShowInvoice} />
        </div>
      )}
    </>
  );
};

export default RecentOrders;
