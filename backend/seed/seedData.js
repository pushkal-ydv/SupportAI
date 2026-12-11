require("dotenv").config({
    path: __dirname + "/../.env"
});

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = require("../config/db");
const Customer = require("../models/Customer");
const Order = require("../models/Order");

const seedData = async () => {
    try {
        await connectDB();

        const customer1 = await Customer.findOneAndUpdate(
            { email: "rahul@gmail.com" },
            { name: "Rahul Sharma", phone: "9876543210" },
            { upsert: true, new: true, runValidators: true }
        );

        const customer2 = await Customer.findOneAndUpdate(
            { email: "priya@gmail.com" },
            { name: "Priya Verma", phone: "9876543211" },
            { upsert: true, new: true, runValidators: true }
        );

        const customer3 = await Customer.findOneAndUpdate(
            { email: "amit@gmail.com" },
            { name: "Amit Kumar", phone: "9876543212" },
            { upsert: true, new: true, runValidators: true }
        );

        const orders = [
            {
                orderNumber: "ORD101",
                customer: customer1._id,
                items: [{ name: "Wireless Headphones", quantity: 1, price: 2000 }],
                totalAmount: 2000,
                status: "Delivered",
                refundStatus: "None"
            },
            {
                orderNumber: "ORD102",
                customer: customer1._id,
                items: [{ name: "Keyboard", quantity: 1, price: 1500 }],
                totalAmount: 1500,
                status: "Shipped",
                refundStatus: "None"
            },
            {
                orderNumber: "ORD103",
                customer: customer2._id,
                items: [{ name: "Smart Watch", quantity: 1, price: 3000 }],
                totalAmount: 3000,
                status: "Delivered",
                refundStatus: "Requested"
            },
            {
                orderNumber: "ORD104",
                customer: customer2._id,
                items: [{ name: "Mouse", quantity: 2, price: 500 }],
                totalAmount: 1000,
                status: "Processing",
                refundStatus: "None"
            },
            {
                orderNumber: "ORD105",
                customer: customer3._id,
                items: [{ name: "Laptop Stand", quantity: 1, price: 1200 }],
                totalAmount: 1200,
                status: "Delivered",
                refundStatus: "Completed"
            }
        ];

        for (const order of orders) {
            await Order.findOneAndUpdate(
                { orderNumber: order.orderNumber },
                order,
                { upsert: true, new: true, runValidators: true }
            );
        }

        console.log("Sample data inserted successfully!");
        process.exit(0);

    } catch (error) {
        console.error("Seeding error:", error);
        process.exit(1);
    }
};

seedData();