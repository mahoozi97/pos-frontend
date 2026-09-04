import { useDispatch, useSelector } from "react-redux";
import { getTotalPrice, removeAllItems } from "../../redux/slices/cartSlice";
import { removeCustomer } from "../../redux/slices/customerSlice";
import { addOrder, createOrder, updateTable } from "../../https";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";
import { useNavigate } from "react-router";
import Invoice from "../invoice/invoice";

const Bill = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartData = useSelector((state) => state.cart);
  const customerData = useSelector((state) => state.customer);
  const totalPrice = useSelector(getTotalPrice);
  const taxRate = 10.0;
  const tax = (totalPrice * taxRate) / 100;
  const totalPriceWithTax = totalPrice + tax;

  const [showInvoice, setShowInvoice] = useState(false);
  const [orderInfo, setOrderInfo] = useState();

  const [paymentMethod, setPaymentMethod] = useState("");

  const checkoutMutation = useMutation({
    mutationFn: (data) => createOrder(data),
    onSuccess: (res) => {
      const { data } = res;
      if (data.payment_url) {
        // Redirect user to Tap's hosted checkout page
        window.location.href = data.payment_url;
      }
    },
  });

  const tableUpdateMutation = useMutation({
    mutationFn: (data) => updateTable(data),
    onSuccess: (res) => {
      const { data } = res;
      enqueueSnackbar(data.message, { variant: "success" });
    },
  });

  const addOrderMutation = useMutation({
    mutationFn: (data) => addOrder(data),
    onSuccess: (res) => {
      const { data } = res.data;

      // Update Table
      const tableData = {
        status: "Booked",
        orderId: data._id,
        tableId: data.table,
      };

      setTimeout(() => {
        tableUpdateMutation.mutate(tableData);
      }, 1500);

      enqueueSnackbar("Order Placed!", { variant: "success" });
      dispatch(removeAllItems());
      dispatch(removeCustomer());
      setShowInvoice(true);
      // navigate("/payment-status");
    },
  });

  const handlePlaceOrder = () => {
    if (cartData.length === 0) {
      enqueueSnackbar("The cart is empty!", { variant: "warning" });
      return;
    }

    if (!paymentMethod) {
      enqueueSnackbar("Please select a payment method!", {
        variant: "warning",
      });
      return;
    }

    let orderData = {
      customerDetails: {
        name: customerData.name,
        phone: customerData.phone,
        guests: customerData.guests,
      },
      bills: {
        total: totalPrice,
        tax: tax,
        totalWithTax: totalPriceWithTax,
      },
      items: cartData,
      table: customerData.table?.tableId,
    };

    if (paymentMethod === "Online") {
      orderData.orderStatus = "PENDING";
      orderData.paymentStatus = "PENDING";

      checkoutMutation.mutate({
        amount: parseFloat(totalPriceWithTax.toFixed(3)), // BHD format
        name: customerData.name,
        phoneNo: customerData.phone,
        orderData,
      });
    } else {
      orderData.orderDate = Date.now(); // for frontend orderId
      orderData.orderStatus = "In Progress";
      orderData.paymentStatus = "PAID";
      orderData.paymentMethod = paymentMethod;

      setOrderInfo(orderData);
      addOrderMutation.mutate({ orderData });
    }
  };

  return (
    <>
      <div className="flex items-center justify-between px-5 mt-2">
        <p className="text-xs text-[#ababab] font-medium mt-2">
          Items({cartData.length})
        </p>
        <h1 className="text-[#f5f5f5] text-md font-bold">
          BD {totalPrice.toFixed(3)}
        </h1>
      </div>

      <div className="flex items-center justify-between px-5 mt-2">
        <p className="text-xs text-[#ababab] font-medium mt-2">Tax(10%)</p>
        <h1 className="text-[#f5f5f5] text-md font-bold">
          BD {tax.toFixed(3)}
        </h1>
      </div>

      <div className="flex items-center justify-between px-5 mt-2">
        <p className="text-xs text-[#ababab] font-medium mt-2">
          Total With Tax
        </p>
        <h1 className="text-[#f5f5f5] text-md font-bold">
          BD {totalPriceWithTax.toFixed(3)}
        </h1>
      </div>

      <div className="flex items-center gap-3 px-5 mt-4">
        <button
          onClick={() => setPaymentMethod("Cash")}
          className={`${paymentMethod === "Cash" ? "bg-[#ababab] text-white" : "bg-[#1f1f1f]"} px-4 py-3 w-full rounded-lg text-[#ababab] font-semibold`}
        >
          Cash
        </button>
        <button
          onClick={() => setPaymentMethod("Online")}
          className={`${paymentMethod === "Online" ? "bg-[#ababab] text-white" : "bg-[#1f1f1f]"} px-4 py-3 w-full rounded-lg text-[#ababab] font-semibold`}
        >
          Online
        </button>
      </div>

      <div className="flex flex-col items-center gap-3 px-5 mt-4">
        <button className="bg-[#025cca] px-4 py-3 w-full rounded-lg text-[#f5f5f5] font-semibold">
          Print Receipt
        </button>
        <button
          onClick={handlePlaceOrder}
          className="bg-[#f6b100] px-4 py-3 w-full rounded-lg text-[#1f1f1f] font-semibold disabled:opacity-50 flex justify-center items-center"
        >
          {checkoutMutation.isPending
            ? "Processing..." // يظهر أثناء تحميل التحويل للباك اند
            : `Place Order`}
        </button>
      </div>

      {showInvoice && (
        <Invoice orderInfo={orderInfo} setShowInvoice={setShowInvoice} />
      )}
    </>
  );
};

export default Bill;
