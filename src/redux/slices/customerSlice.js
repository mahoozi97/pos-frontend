import { createSlice } from "@reduxjs/toolkit";

const initialState = JSON.parse(localStorage.getItem("saved_customer")) || {
  orderId: "",
  name: "",
  phone: 0,
  guests: 0,
  table: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    setCustomer: (state, action) => {
      const { name, phone, guests } = action.payload;
      state.orderId = `${Date.now()}`;
      state.name = name;
      state.phone = phone;
      state.guests = guests;
    },
    removeCustomer: (state) => {
      ((state.orderId = ""), (state.name = ""));
      state.phone = 0;
      state.guests = 0;
      state.table = null;
    },
    updateTable: (state, action) => {
      state.table = action.payload.table;
    },
  },
});

export const { setCustomer, removeCustomer, updateTable } =
  customerSlice.actions;
export default customerSlice.reducer;
