import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import { getOrders, updateOrderStatus } from "../../https/index";
import { formatDateTime } from "../../utils";
import Invoice from "../invoice/invoice";
import { useState } from "react";

const RecentOrders = () => {
  const queryClient = useQueryClient();
  const [showInvoice, setShowInvoice] = useState(false);
  const [orderInfo, setOrderInfo] = useState();

  const handleStatusChange = ({ orderId, orderStatus }) => {
    console.log(orderId);
    orderStatusUpdateMutation.mutate({ orderId, orderStatus });
  };

  const orderStatusUpdateMutation = useMutation({
    mutationFn: ({ orderId, orderStatus }) =>
      updateOrderStatus({ orderId, orderStatus }),
    onSuccess: (data) => {
      enqueueSnackbar("Order status updated successfully!", {
        variant: "success",
      });
      queryClient.invalidateQueries(["orders"]); // Refresh order list
    },
  });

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

  if (isError) {
    enqueueSnackbar("Something went wrong!", { variant: "error" });
  }

  return (
    <>
      <div className="container mx-auto bg-[#262626] p-4 rounded-lg min-h-125">
        <h2 className="text-[#f5f5f5] text-xl font-semibold mb-4">
          Recent Orders
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[#f5f5f5]">
            <thead className="bg-[#333] text-[#ababab]">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date & Time</th>
                <th className="p-3">Items</th>
                <th className="p-3">Table No</th>
                <th className="p-3">Total</th>
                <th className="p-3 text-center">Payment Method</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="p-0">
                    <div className="flex items-center justify-center h-64 w-full">
                      <p className="text-gray-500">Loading Orders...</p>
                    </div>
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td colSpan={8} className="p-0">
                    <div className="flex items-center justify-center h-64 w-full">
                      <p className="text-gray-500">Something went wrong</p>
                    </div>
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-0">
                    <div className="flex items-center justify-center h-64 w-full">
                      <p className="text-gray-500">No orders available!</p>
                    </div>
                  </td>
                </tr>
              ) : (
                orders?.map((order) => (
                  <tr
                    key={order._id}
                    onClick={() => {
                      setOrderInfo(order);
                      setShowInvoice(true);
                    }}
                    className="border-b border-gray-600 hover:bg-[#333] cursor-pointer"
                  >
                    <td className="p-4">
                      #{Math.floor(new Date(order.orderDate).getTime())}
                    </td>
                    <td className="p-4">{order.customerDetails.name}</td>
                    <td className="p-4">
                      <select
                        className={`bg-[#1a1a1a] text-[#f5f5f5] border border-gray-500 p-2 rounded-lg focus:outline-none ${
                          order.orderStatus === "Ready"
                            ? "text-green-500"
                            : "text-yellow-500"
                        }`}
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange({
                            orderId: order._id,
                            orderStatus: e.target.value,
                          })
                        }
                      >
                        <option className="text-yellow-500" value="In Progress">
                          In Progress
                        </option>
                        <option className="text-green-500" value="Ready">
                          Ready
                        </option>
                      </select>
                    </td>
                    <td className="p-4">{formatDateTime(order.orderDate)}</td>
                    <td className="p-4">{order.items.length} Items</td>
                    <td className="p-4">Table - {order.table.tableNo}</td>
                    <td className="p-4">BD {order.bills.totalWithTax}</td>
                    <td className="flex justify-center p-6">
                      {order.paymentMethod}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
