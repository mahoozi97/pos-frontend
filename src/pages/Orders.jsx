import { useState } from "react";
import OrderCard from "../components/orders/OrderCard";
import BackButton from "../components/shared/BackButton";
import BottomNav from "../components/shared/BottomNav";

const Orders = () => {
  const [status, setStatus] = useState("all");
  return (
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
            onClick={() => setStatus("all")}
            className={`text-[#ababab] text-lg rounded-lg ${status === "all" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
          >
            All
          </button>
          <button
            onClick={() => setStatus("progress")}
            className={`text-[#ababab] text-lg rounded-lg ${status === "progress" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
          >
            In Progress
          </button>
          <button
            onClick={() => setStatus("ready")}
            className={`text-[#ababab] text-lg rounded-lg ${status === "ready" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
          >
            Ready
          </button>
          <button
            onClick={() => setStatus("completed")}
            className={`text-[#ababab] text-lg rounded-lg ${status === "completed" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-wrap content-start items-start gap-6 justify-center px-14 py-4 pb-28 overflow-y-scroll scrollbar-none">
        <OrderCard />
        <OrderCard />
        <OrderCard />
        <OrderCard />
        <OrderCard />
      </div>

      <BottomNav />
    </section>
  );
};

export default Orders;
