import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { verifyPayment } from "../https";
import { enqueueSnackbar } from "notistack";
import Invoice from "../components/invoice/invoice";

const PaymentStatus = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [orderInfo, setOrderInfo] = useState(null);
  const [status, setStatus] = useState(null); // "success" | "failed" | null
  const [invalidLink, setInvalidLink] = useState(false);

  const hasFired = useRef(false);
  const tapId = searchParams.get("tap_id");

  const verifyMutation = useMutation({
    mutationFn: verifyPayment,
    onSuccess: (res) => {
      const { data } = res;
      enqueueSnackbar(data.message, { variant: "success" });
      setOrderInfo(data.data);
      setStatus("success");
    },
    onError: (error) => {
      const errMsg =
        error?.response?.data?.message || error?.message || "Payment failed";
      enqueueSnackbar(errMsg, { variant: "error" });
      setOrderInfo(null);
      setStatus("failed");
    },
    onSettled: () => {
      localStorage.clear();
      // localStorage.removeItem("saved_cart");
      // localStorage.removeItem("saved_customer");
    },
  });

  useEffect(() => {
    if (!tapId) {
      setInvalidLink(true);
      return;
    }

    if (!hasFired.current) {
      hasFired.current = true;
      verifyMutation.mutate({ tap_id: tapId });
    }
  }, [tapId]);

  return (
    <div className="min-h-screen bg-[#121212] text-[#f5f5f5] flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-6 mt-5">Order Status</h2>

      {invalidLink ? (
        <div className="text-center">
          <p className="text-lg">Invalid link: no transaction ID found.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-[#025cca] px-6 py-2 rounded-lg font-semibold"
          >
            Return to Home
          </button>
        </div>
      ) : verifyMutation.isPending ? (
        <p className="text-[#ababab]">Please wait, confirming payment...</p>
      ) : (
        // Once we have a status from the backend, the Invoice IS the page —
        // no separate message UI underneath it anymore.
        <Invoice orderInfo={orderInfo} status={status} />
      )}
    </div>
  );
};

export default PaymentStatus;