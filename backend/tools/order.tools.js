const Order = require("../models/Order");
const Customer = require("../models/Customer");

// Get complete order details
const getOrderByNumber = async (orderNumber) => {
  try {
    const order = await Order.findOne({ orderNumber }).populate(
      "customer",
      "name email",
    );

    if (!order) {
      return null;
    }

    return order;
  } catch (error) {
    console.error("Error fetching order:", error.message);
    throw error;
  }
};

// Get refund status
const getRefundStatus = async (orderNumber) => {
  try {
    const order = await Order.findOne({ orderNumber });

    if (!order) {
      return null;
    }

    return order.refundStatus;
  } catch (error) {
    console.error("Error fetching refund status:", error.message);
    throw error;
  }
};

// Export both functions
module.exports = {
  getOrderByNumber,
  getRefundStatus,
};
