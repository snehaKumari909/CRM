const Order = require("../models/Order");



// TOTAL ORDERS
exports.getDashboardStats = async (req, res) => {

  try {

    // Total Orders
    const totalOrders = await Order.countDocuments();



    // Orders By Status
    const ordersByStatus = await Order.aggregate([

      {
        $group: {

          _id: "$status",

          count: { $sum: 1 }

        }
      }

    ]);



    // Factory Wise Orders
    const factoryWiseOrders = await Order.aggregate([

      {
        $group: {

          _id: "$factory",

          count: { $sum: 1 }

        }
      }

    ]);



    // Monthly Orders
    const monthlyOrders = await Order.aggregate([

      {
        $group: {

          _id: {

            month: {
              $month: "$createdAt"
            }

          },

          count: {
            $sum: 1
          }

        }
      },

      {
        $sort: {
          "_id.month": 1
        }
      }

    ]);



    res.json({

      totalOrders,

      ordersByStatus,

      factoryWiseOrders,

      monthlyOrders

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};