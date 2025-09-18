import express from 'express'
import mongoose from 'mongoose'
import Product from './models/product.models.js';
// const Product = require('./models/product.model.js');
const app = express();

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/testdb")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.listen(3000, ()=>{
    console.log('Server is running on  port 3000');
});

app.get('/',(req, res)=>{
    res.send("Hello from Node API Server")
});

app.get('/api/products', async(req, res)=>{
    try {
       const product = await Product.find({}); 
       res.status(200).json(product);
    } catch (error) {
      res.status(500).json({message: error.message});  
    }
});

app.get('/api/product/:id', async(req, res)=>{
    try {
        const {id} = req.params;
        const product = await Product.findById(id);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

app.post('/api/products', async(req, res)=>{
   try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
   } catch (error) {
        res.status(500).json({message: error.message});
   }
});

//update a product
app.put('/api/product/:id', async(req, res)=>{
   try {
       const {id} = req.params;
       const product = await Product.findByIdAndUpdate(id, req.body);
       if(!product){
        return req.status(400).json({message:"Product not found"});
       }
      const updatedproduct = await Product.findById(id); 
      res.status(200).json(updatedproduct);

   } catch (error) {
        res.status(500).json({message: error.message});
   }
});

//Delete product api
app.delete('/api/product/:id', async(req, res)=>{
    try {
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        res.status(200).json({message:"Product deleted Successfully"});
    } catch (error) {
      res.status(500).json({message:error.message});  
    }
});

// app.get('/myname',(req, res)=>{
//     res.send("Nistha")
// });


