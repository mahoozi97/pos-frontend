import { useState } from "react";
import OrderCard from "../components/orders/OrderCard";
import BackButton from "../components/shared/BackButton";
import BottomNav from "../components/shared/BottomNav";
import { getOrders } from "../https";
import Loading from "../components/shared/Loading";
import { Error } from "../components/shared/Error";
import EmptyState from "../components/shared/EmptyState";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Invoice from "../components/invoice/invoice";

const Orders = () => {
  const [status, setStatus] = useState("");

  const [showInvoice, setShowInvoice] = useState(false);
  const [orderInfo, setOrderInfo] = useState();

  const {
    data: orders,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orders", status],
    queryFn: () => getOrders(status),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData, // Keeps old data on screen while fetching new data to avoid loading screens
  });

  // Just return a fallback UI if you want
  if (isLoading) return <Loading />;
  if (isError) return <Error />;

  // if (!orders || orders.length === 0)
  //   return <EmptyState title="No Order Found!" />;

  return (
    <>
      <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-10 py-4 shrink-0">
          <div className="flex items-center gap-4">
            <BackButton />
            <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wider">
              Orders
            </h1>
          </div>
          <div className="flex items-center justify-around gap-4">
            <button
              onClick={() => setStatus("")}
              className={`text-[#ababab] text-lg rounded-lg ${status === "" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
            >
              All
            </button>
            <button
              onClick={() => setStatus("In Progress")}
              className={`text-[#ababab] text-lg rounded-lg ${status === "In Progress" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
            >
              In Progress
            </button>
            <button
              onClick={() => setStatus("Ready")}
              className={`text-[#ababab] text-lg rounded-lg ${status === "Ready" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
            >
              Ready
            </button>
            <button
              onClick={() => setStatus("Completed")}
              className={`text-[#ababab] text-lg rounded-lg ${status === "Completed" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
            >
              Completed
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 flex flex-wrap content-start items-start gap-6 justify-center px-14 py-4 pb-28 overflow-y-scroll scrollbar-none">
          {!orders || orders.length === 0 ? (
            <EmptyState title="No Order Found!" />
          ) : (
            orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                setOrderInfo={setOrderInfo}
                setShowInvoice={setShowInvoice}
              />
            ))
          )}
        </div>

        <BottomNav />
      </section>

      {showInvoice && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center overflow-y-auto p-4 py-10">
          <Invoice orderInfo={orderInfo} setShowInvoice={setShowInvoice} />
        </div>
      )}
    </>
  );
};

export default Orders;
