import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { verifyPayment } from "../https";
import { enqueueSnackbar } from "notistack";
import Invoice from "../components/invoice/invoice";

const PaymentStatus = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [message, setMessage] = useState("Verifying payment status...");
  const [orderInfo, setOrderInfo] = useState(null);
  const [status, setStatus] = useState(null); // "success" | "failed" | null
  const [showInvoice, setShowInvoice] = useState(false);

  const hasFired = useRef(false);
  const tapId = searchParams.get("tap_id");

  const verifyMutation = useMutation({
    mutationFn: verifyPayment,
    onSuccess: (res) => {
      const { data } = res;
      setMessage(data.message);
      setOrderInfo(data.data);
      setStatus("success");
      setShowInvoice(true);
      enqueueSnackbar(data.message, { variant: "success" });
    },
    onError: (error) => {
      const errMsg =
        error?.response?.data?.message || error?.message || "Payment failed";
      setMessage(errMsg);
      setOrderInfo(null);
      setStatus("failed");
      setShowInvoice(true);
      enqueueSnackbar(errMsg, { variant: "error" });
    },
  });

  useEffect(() => {
    if (!tapId) {
      setMessage("Invalid link: no transaction ID found.");
      return;
    }

    if (!hasFired.current) {
      hasFired.current = true;
      verifyMutation.mutate({ tap_id: tapId });
    }
  }, [tapId]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#121212] text-[#f5f5f5]">
      <h2 className="text-2xl font-bold mb-4">Order Status</h2>

      {verifyMutation.isPending ? (
        <p className="text-[#ababab]">Please wait, confirming payment...</p>
      ) : (
        <div className="text-center">
          <p className="text-lg">{message}</p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-[#025cca] px-6 py-2 rounded-lg font-semibold"
          >
            Return to Home
          </button>
        </div>
      )}

      {showInvoice && (
        <Invoice
          orderInfo={orderInfo}
          status={status}
          setShowInvoice={setShowInvoice}
        />
      )}
    </div>
  );
};

export default PaymentStatus;