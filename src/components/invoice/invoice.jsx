import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaXmark } from "react-icons/fa6";
import { useNavigate } from "react-router";

const Invoice = ({ orderInfo, status = "success", setShowInvoice }) => {
  const navigate = useNavigate();
  const invoiceRef = useRef(null);
  const isSuccess = status === "success" && orderInfo;

  const handlePrint = () => {
    const printContent = invoiceRef.current.innerHTML;
    const WinPrint = window.open("", "", "width=900,height=650");

    WinPrint.document.write(`
            <html>
              <head>
                <title>Order Receipt</title>
                <style>
                  body { font-family: Arial, sans-serif; padding: 20px; }
                  .receipt-container { width: 300px; border: 1px solid #ddd; padding: 10px; }
                  h2 { text-align: center; }
                </style>
              </head>
              <body>
                ${printContent}
              </body>
            </html>
          `);

    WinPrint.document.close();
    WinPrint.focus();
    setTimeout(() => {
      WinPrint.print();
      WinPrint.close();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-9999 text-gray-700">
      <div className="bg-white p-4 rounded-lg shadow-lg w-100">
        <div ref={invoiceRef} className="p-4">
          {/* Header icon: check for success, X for failure */}
          <div className="flex justify-center mb-4">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 150 }}
              className={`w-12 h-12 border-8 rounded-full flex items-center justify-center shadow-lg ${
                isSuccess
                  ? "border-green-500 bg-green-500"
                  : "border-red-500 bg-red-500"
              }`}
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="text-2xl"
              >
                {isSuccess ? (
                  <FaCheck className="text-white" />
                ) : (
                  <FaXmark className="text-white" />
                )}
              </motion.span>
            </motion.div>
          </div>

          <h2 className="text-xl font-bold text-center mb-2">
            {isSuccess ? "Order Receipt" : "Payment Failed"}
          </h2>
          <p className="text-gray-600 text-center">
            {isSuccess
              ? "Thank you for your order!"
              : "We couldn't confirm your payment. Please try again or contact support."}
          </p>

          {/* Only render order details when we actually have orderInfo */}
          {isSuccess && (
            <>
              <div className="mt-4 border-t pt-4 text-sm text-gray-700">
                <p>
                  <strong>Order ID:</strong>{" "}
                  {Math.floor(new Date(orderInfo.orderDate).getTime())}
                </p>
                <p>
                  <strong>Name:</strong> {orderInfo.customerDetails.name}
                </p>
                <p>
                  <strong>Phone:</strong> {orderInfo.customerDetails.phone}
                </p>
                <p>
                  <strong>Guests:</strong> {orderInfo.customerDetails.guests}
                </p>
              </div>

              <div className="mt-4 border-t pt-4">
                <h3 className="text-sm font-semibold">Items Ordered</h3>
                <ul className="text-sm text-gray-700">
                  {orderInfo.items.map((item, index) => (
                    <li
                      key={index}
                      className="flex justify-between items-center text-xs"
                    >
                      <span>
                        {item.name} x{item.quantity}
                      </span>
                      <span>BD {item.price.toFixed(3)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 border-t pt-4 text-sm">
                <p>
                  <strong>Subtotal:</strong> BD{" "}
                  {orderInfo.bills.total.toFixed(3)}
                </p>
                <p>
                  <strong>Tax:</strong> BD {orderInfo.bills.tax.toFixed(3)}
                </p>
                <p className="text-md font-semibold">
                  <strong>Grand Total:</strong> BD
                  {orderInfo.bills.totalWithTax.toFixed(3)}
                </p>
              </div>

              <div className="mb-2 mt-2 text-xs">
                {orderInfo.paymentMethod === "Cash" ? (
                  <p>
                    <strong>Payment Method:</strong> {orderInfo.paymentMethod}
                  </p>
                ) : (
                  <>
                    <p>
                      <strong>Payment Method:</strong> {orderInfo.paymentMethod}
                    </p>
                    <p>
                      <strong>Tap Order ID:</strong>{" "}
                      {orderInfo.paymentData?.tapOrderId}
                    </p>
                    <p>
                      <strong>Tap Payment ID:</strong>{" "}
                      {orderInfo.paymentData?.tapPaymentId}
                    </p>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-4">
          {isSuccess && (
            <button
              onClick={handlePrint}
              className="text-blue-500 hover:underline text-xs px-4 py-2 rounded-lg"
            >
              Print Receipt
            </button>
          )}
          <button
            onClick={() => {
              setShowInvoice(false);
              navigate("/");
            }}
            className={`text-red-500 hover:underline text-xs px-4 py-2 rounded-lg ${
              !isSuccess ? "ml-auto" : ""
            }`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
