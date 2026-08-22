import { useState } from "react";
import BackButton from "../components/shared/BackButton";
import BottomNav from "../components/shared/BottomNav";
import TableCard from "../components/tables/TableCard";
import { tables } from "../constant";

const Tables = () => {
  const [status, setStatus] = useState("all");
  return (
    <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-10 py-4 shrink-0">
        <div className="flex items-center gap-4">
          <BackButton />
          <h1 className="text-[#f5f5f5] text-2xl font-bold tracking-wider">
            Tables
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
            onClick={() => setStatus("booked")}
            className={`text-[#ababab] text-lg rounded-lg ${status === "booked" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
          >
            Booked
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 flex flex-wrap content-start items-start gap-6 justify-center px-14 py-4 pb-28 overflow-y-scroll scrollbar-none">
        {tables.map((table) => {
          return (
            <TableCard
              id={table.id}
              key={table.id}
              name={table.name}
              status={table.status}
              initials={table.initial}
              seats={table.seats}
            />
          );
        })}
      </div>

      <BottomNav />
    </section>
  );
};

export default Tables;
