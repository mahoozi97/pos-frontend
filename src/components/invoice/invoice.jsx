import React, { useRef } from "react";
import { motion } from "framer-motion";
import { FaCheck, FaXmark } from "react-icons/fa6";
import { useLocation, useNavigate } from "react-router";
import { formatCurrency } from "../../utils";

const Invoice = ({ orderInfo, status = "success", setShowInvoice }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const invoiceRef = useRef(null);
  const isSuccess = status === "success" && orderInfo;

  const handlePrint = () => {
    const printContent = invoiceRef.current.innerHTML;

    // Hidden iframe + srcdoc avoids the deprecated document.write API
    // and doesn't require a popup window (no popup-blocker issues either).
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";

    iframe.srcdoc = `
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
    `;

    iframe.onload = () => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 1000);
    };

    document.body.appendChild(iframe);
  };

  return (
    // No more full-viewport flex-centering here — this now renders as
    // ordinary page content instead of acting like an overlay/modal.
    <div className="text-gray-700 max-w-2xl w-full mx-auto mb-5">
      <div className="bg-white rounded-lg shadow-lg flex flex-col">
        {/* Scrollable receipt content */}
        <div ref={invoiceRef} className="p-4 overflow-y-auto">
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
                      <span> BD {formatCurrency(item.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 border-t pt-4 text-sm">
                <p>
                  <strong>Subtotal:</strong> BD{" "}
                  {formatCurrency(orderInfo.bills.total)}
                </p>
                <p>
                  <strong>Tax:</strong> BD {formatCurrency(orderInfo.bills.tax)}
                </p>
                <p className="text-md font-semibold">
                  <strong>Grand Total:</strong> <span>BD </span>
                  {formatCurrency(orderInfo.bills.totalWithTax)}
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

        {/* Buttons stay pinned outside the scroll area */}
        <div className="flex justify-between p-4 border-t">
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
              setShowInvoice?.(false);
              if (location.pathname === "/menu") {
                navigate("/");
              }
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
