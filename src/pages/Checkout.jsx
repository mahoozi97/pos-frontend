// import { useMutation } from "@tanstack/react-query";
// import { createCheckoutSession } from "../https";

// const CheckoutPage = ({ amount, firstName, email }) => {
  

//   const handlePay = () => {
//     checkoutMutation.mutate({
//       amount: amount,
//       currency: "BHD",
//       customer: {
//         firstName: firstName,
//         email: email,
//       },
//     });
//   };

//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h2>Checkout</h2>
//       <p>Total Amount: {amount} BHD</p>
//       <button
//         onClick={handlePay}
//         disabled={checkoutMutation.isPending}
//         style={{
//           padding: "12px 24px",
//           backgroundColor: "#2563eb",
//           color: "#fff",
//           border: "none",
//           borderRadius: "6px",
//           cursor: "pointer",
//           fontSize: "16px",
//         }}
//       >
//         {checkoutMutation.isPending ? "Redirecting..." : "Proceed to Payment"}
//       </button>
//     </div>
//   );
// };

// export default CheckoutPage;
