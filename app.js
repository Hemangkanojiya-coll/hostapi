require('dotenv').config();
const express = require('express');
const app = express();
const conectDB = require('./db/connect');
const productsRouter = require('./routes/products');

app.get('/', (req, res) => {
  res.send('Hello World!');
});

//middleware 

app.use("/api/products",productsRouter);


const PORT = process.env.PORT || 3000;
const start = async() => {  
    await conectDB(process.env.MONGODB_URL);
    try{
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }catch (error) {
        console.error('Error starting the server:', error);
    }
}

start();
