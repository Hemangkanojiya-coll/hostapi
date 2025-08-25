require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product');
const productJson = require('./products.json');

const start = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Database connected");

        await Product.create(productJson);
        console.log("Data inserted successfully");

        await mongoose.connection.close();
        console.log("Connection closed");
    } catch (error) {
        console.error("Error starting the server:", error);
    }
};

start();
