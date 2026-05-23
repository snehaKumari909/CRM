import React, { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

import API from "../services/api";

const NewOrder = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({

    sales_order_ref: "",

    buyer_po_ref: "",

    buyer_name: "",

    entry_date: "",

    factory_inform_date: "",

    factory: "",

    status: "Draft",

    items: [
      {
        product_name: "",
        quantity: "",
        price: "",
      },
    ],
  });

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  // Handle Item Change
  const handleItemChange = (index, e) => {

    const values = [...formData.items];

    values[index][e.target.name] = e.target.value;

    setFormData({

      ...formData,

      items: values,
    });
  };

  // Add Item
  const addItem = () => {

    setFormData({

      ...formData,

      items: [

        ...formData.items,

        {
          product_name: "",
          quantity: "",
          price: "",
        },
      ],
    });
  };

  // Remove Item
  const removeItem = (index) => {

    const values = [...formData.items];

    values.splice(index, 1);

    setFormData({

      ...formData,

      items: values,
    });
  };

  // Submit Form
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post("/orders", formData);

      alert("Order Created Successfully");

      console.log(formData);

    } catch (error) {

      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="flex bg-[#f7f5f3] min-h-screen">

      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main */}
      <div className="flex-1">

        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} />

        {/* Content */}
        <div className="p-4 md:p-8">

          {/* Top */}
          <div className="mb-8">

            <h1 className="text-4xl font-serif font-bold text-[#3d2a1f]">
              Create New Order
            </h1>

            <p className="text-gray-500 mt-2">
              Add production order details
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border p-6 md:p-8"
          >

            {/* Basic Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Sales Order Ref */}
              <div>

                <label className="block mb-2 text-gray-700">
                  Sales Order Ref
                </label>

                <input
                  type="text"
                  name="sales_order_ref"
                  value={formData.sales_order_ref}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-none"
                  required
                />
              </div>

              {/* Buyer PO Ref */}
              <div>

                <label className="block mb-2 text-gray-700">
                  Buyer PO Ref
                </label>

                <input
                  type="text"
                  name="buyer_po_ref"
                  value={formData.buyer_po_ref}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-none"
                />
              </div>

              {/* Buyer Name */}
              <div>

                <label className="block mb-2 text-gray-700">
                  Buyer Name
                </label>

                <input
                  type="text"
                  name="buyer_name"
                  value={formData.buyer_name}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-none"
                />
              </div>

              {/* Entry Date */}
              <div>

                <label className="block mb-2 text-gray-700">
                  Entry Date
                </label>

                <input
                  type="date"
                  name="entry_date"
                  value={formData.entry_date}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-none"
                />
              </div>

              {/* Factory Inform Date */}
              <div>

                <label className="block mb-2 text-gray-700">
                  Factory Inform Date
                </label>

                <input
                  type="date"
                  name="factory_inform_date"
                  value={formData.factory_inform_date}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-none"
                />
              </div>

              {/* Factory */}
              <div>

                <label className="block mb-2 text-gray-700">
                  Factory
                </label>

                <input
                  type="text"
                  name="factory"
                  value={formData.factory}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-none"
                />
              </div>

              {/* Status */}
              <div>

                <label className="block mb-2 text-gray-700">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 outline-none"
                >

                  <option>Draft</option>

                  <option>In Production</option>

                  <option>Dispatched</option>

                  <option>Delivered</option>

                </select>
              </div>
            </div>

            {/* Items */}
            <div className="mt-10">

              <div className="flex items-center justify-between mb-5">

                <h2 className="text-2xl font-bold">
                  Order Items
                </h2>

                <button
                  type="button"
                  onClick={addItem}
                  className="bg-[#4b3124] text-white px-4 py-2 rounded-lg"
                >
                  + Add Item
                </button>
              </div>

              <div className="space-y-5">

                {formData.items.map((item, index) => (

                  <div
                    key={index}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4 border rounded-xl p-4"
                  >

                    {/* Product Name */}
                    <input
                      type="text"
                      name="product_name"
                      placeholder="Product Name"
                      value={item.product_name}
                      onChange={(e) =>
                        handleItemChange(index, e)
                      }
                      className="border rounded-lg p-3"
                    />

                    {/* Quantity */}
                    <input
                      type="number"
                      name="quantity"
                      placeholder="Quantity"
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(index, e)
                      }
                      className="border rounded-lg p-3"
                    />

                    {/* Price */}
                    <input
                      type="number"
                      name="price"
                      placeholder="Price"
                      value={item.price}
                      onChange={(e) =>
                        handleItemChange(index, e)
                      }
                      className="border rounded-lg p-3"
                    />

                    {/* Remove */}
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="bg-red-500 text-white rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-10 bg-[#4b3124] text-white px-8 py-3 rounded-lg hover:opacity-90"
            >
              Create Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewOrder;