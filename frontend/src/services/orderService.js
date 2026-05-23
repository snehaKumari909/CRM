import API from "./api";

// GET ALL ORDERS
export const getOrders = async () => {

  const response = await API.get("/orders");

  return response.data;
};

// DELETE ORDER
export const deleteOrder = async (id) => {

  const response = await API.delete(`/orders/${id}`);

  return response.data;
};