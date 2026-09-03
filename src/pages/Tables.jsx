import { useEffect, useState } from "react";
import BackButton from "../components/shared/BackButton";
import BottomNav from "../components/shared/BottomNav";
import TableCard from "../components/tables/TableCard";
// import { tables } from "../constant";
import { getTables } from "../https";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Loading from "../components/shared/Loading";
import { Error } from "../components/shared/Error";
import EmptyState from "../components/shared/EmptyState";
import { div } from "framer-motion/client";

const Tables = () => {
  const [status, setStatus] = useState("");

  const {
    data: tables,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["tables", status],
    queryFn: () => getTables(status),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData, // Keeps old data on screen while fetching new data to avoid loading screens
  });

  // Just return a fallback UI if you want
  if (isLoading) return <Loading />;
  if (isError) return <Error />;

  // if (!tables || tables.length === 0)
  //   return <EmptyState title="No Table Found!" />;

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
            onClick={() => setStatus("")}
            className={`text-[#ababab] text-lg rounded-lg ${status === "" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
          >
            All
          </button>
          <button
            onClick={() => setStatus("Booked")}
            className={`text-[#ababab] text-lg rounded-lg ${status === "Booked" && "bg-[#383838]"} px-5 py-2 font-semibold cursor-pointer`}
          >
            Booked
          </button>
        </div>
      </div>
      <div className="flex-1 min-h-0 flex flex-wrap content-start items-start gap-6 justify-center px-14 py-4 pb-28 overflow-y-scroll scrollbar-none">
        {!tables || tables.length === 0 ? (
          <EmptyState title="No Table Found!" />
        ) : (
          tables.map((table) => (
            <TableCard
              id={table._id}
              key={table._id}
              tableNo={table.tableNo}
              status={table.status}
              initials={table?.currentOrder?.customerDetails?.name}
              seats={table.seats}
            />
          ))
        )}
      </div>

      <BottomNav />
    </section>
  );
};

export default Tables;
