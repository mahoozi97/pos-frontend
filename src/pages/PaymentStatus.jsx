import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { verifyPayment } from "../https";
import { enqueueSnackbar } from "notistack";

const PaymentStatus = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying payment status...");
  // 1. Create a ref to track if the mutation has fired
  const hasFired = useRef(false);

  const tapId = searchParams.get("tap_id");

  const verifyMutation = useMutation({
    mutationFn: verifyPayment,
    onSuccess: (res) => {
      const { data } = res;
      setMessage(data.message);
      enqueueSnackbar(data.message, { variant: "success" });
    },
    onError: (error) => {
      setMessage(
        error?.response?.data?.message || error?.message || "Payment failed",
      );
    },
  });

  useEffect(() => {
    if (!tapId) {
      setMessage("Invalid link: no transaction ID found.");
      return;
    }

    // 2. Only fire if it hasn't been fired yet
    if (!hasFired.current) {
      hasFired.current = true; // Lock it immediately
      verifyMutation.mutate({ tap_id: tapId });
    }
  }, [tapId]); // React Query will handle the rest securely

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-[#121212] text-[#f5f5f5]">
      <h2 className="text-2xl font-bold mb-4">Order Status</h2>

      {verifyMutation.isPending ? (
        <p className="text-[#ababab]">
          Please wait, confirming payment...
        </p>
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
    </div>
  );
};

export default PaymentStatus;