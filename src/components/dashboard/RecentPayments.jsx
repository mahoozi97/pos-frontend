import React from "react";
import { getPayments } from "../../https";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { formatCurrency, formatDateTime } from "../../utils";

const RecentPayments = () => {
  const {
    data: payments,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["payments"],
    queryFn: () => getPayments(),
    select: (response) => response.data.data,
    placeholderData: keepPreviousData, // Keeps old data on screen while fetching new data to avoid loading screens
  });
  return (
    <div className="container mx-auto bg-[#262626] p-4 rounded-lg min-h-125">
      <h2 className="text-[#f5f5f5] text-xl font-semibold mb-4">
        Recent Payments
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full table-fixed text-left text-[#f5f5f5]">
          <thead className="bg-[#333] text-[#ababab]">
            <tr>
              <th className="p-3 w-40">Tap Order ID</th>
              <th className="p-3 w-40">Payment ID</th>
              <th className="p-3 w-24">Amount</th>
              <th className="p-3 w-28">Status</th>
              <th className="p-3 w-36">Date & Time</th>
              <th className="p-3 w-28">Method</th>
              <th className="p-3 w-32">Res Order ID</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={7} className="p-0">
                  <div className="flex items-center justify-center h-64 w-full">
                    <p className="text-gray-500">Loading Payments...</p>
                  </div>
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={7} className="p-0">
                  <div className="flex items-center justify-center h-64 w-full">
                    <p className="text-gray-500">Something went wrong</p>
                  </div>
                </td>
              </tr>
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-0">
                  <div className="flex items-center justify-center h-64 w-full">
                    <p className="text-gray-500">No orders available!</p>
                  </div>
                </td>
              </tr>
            ) : (
              payments?.map((payment) => (
                <tr
                  key={payment._id}
                  className="border-b border-gray-600 hover:bg-[#333]"
                >
                  <td className="p-4 break-all whitespace-normal">
                    {payment.orderId}
                  </td>
                  <td className="p-4 break-all whitespace-normal">
                    {payment.paymentId}
                  </td>
                  <td className="p-4">BD {formatCurrency(payment.amount)}</td>
                  <td className="p-4">{payment.status}</td>
                  <td className="p-4">{formatDateTime(payment.createdAt)}</td>
                  <td className="p-4">{payment.method}</td>
                  <td className="p-4 break-all whitespace-normal">
                    {payment.restaurantOrderId}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentPayments;
