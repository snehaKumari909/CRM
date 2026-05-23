import React, {
  useEffect,
  useState,
} from "react";

import {
  Search,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

import {
  getOrders,
  deleteOrder,
} from "../services/orderService";

const Orders = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  // Fetch Orders
  const fetchOrders = async () => {

    try {

      const data = await getOrders();

      setOrders(data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchOrders();

  }, []);

  // Delete Order
  const handleDelete = async (id) => {

    try {

      await deleteOrder(id);

      fetchOrders();

    } catch (error) {

      console.log(error);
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
          <div className="mb-6">

            <h1 className="text-4xl font-serif font-bold text-[#3d2a1f]">
              Orders
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your production orders
            </p>
          </div>

          {/* Search + Filter */}
          <div className="bg-white rounded-2xl border p-4 flex flex-col md:flex-row gap-4 mb-6">

            {/* Search */}
            <div className="flex items-center border rounded-lg px-4 flex-1">

              <Search size={20} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search by reference, buyer..."
                className="w-full p-3 outline-none"
              />
            </div>

            {/* Filter */}
            <select className="border rounded-lg px-4 py-3 w-full md:w-[220px]">

              <option>All Statuses</option>

              <option>Draft</option>

              <option>In Production</option>

              <option>Delivered</option>

            </select>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-2xl border overflow-x-auto">

            <table className="w-full">

              <thead className="border-b bg-gray-50">

                <tr className="text-left text-gray-600">

                  <th className="p-4">
                    Sales Order Ref
                  </th>

                  <th className="p-4">
                    Buyer
                  </th>

                  <th className="p-4">
                    Buyer PO
                  </th>

                  <th className="p-4">
                    Entry Date
                  </th>

                  <th className="p-4">
                    Items
                  </th>

                  <th className="p-4">
                    Status
                  </th>

                  <th className="p-4 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td
                      colSpan="7"
                      className="text-center p-8"
                    >
                      Loading...
                    </td>
                  </tr>

                ) : orders.length === 0 ? (

                  <tr>
                    <td
                      colSpan="7"
                      className="text-center p-8"
                    >
                      No Orders Found
                    </td>
                  </tr>

                ) : (

                  orders.map((order) => (

                    <tr
                      key={order.id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-4 font-semibold">
                        {order.sales_order_ref}
                      </td>

                      <td className="p-4">
                        {order.buyer_name || "-"}
                      </td>

                      <td className="p-4">
                        {order.buyer_po_ref || "-"}
                      </td>

                      <td className="p-4">
                        {order.entry_date || "-"}
                      </td>

                      <td className="p-4">
                        {order.items?.length || 0}
                      </td>

                      <td className="p-4">

                        <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-md text-sm">

                          {order.status}

                        </span>
                      </td>

                      <td className="p-4">

                        <div className="flex items-center justify-end gap-4">

                          <button>
                            <Eye size={20} />
                          </button>

                          <button>
                            <Pencil size={20} />
                          </button>

                          <button
                            onClick={() => handleDelete(order.id)}
                            className="text-red-500"
                          >
                            <Trash2 size={20} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;