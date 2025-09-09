const express=require("express");
const  cors=require("cors");
const connectDB=require('./config/db_connect');
const app = express();
const port = process.env.PORT || 5000;
require('dotenv').config();


// connect to DB
connectDB();



// routes
app.use(express.json());
app.use(cors());
app.use("/user",require("./routes/user"))
app.use("/Product",require("./routes/product"))
app.use("/commande",require("./routes/commande"))

//server
// const PORT=process.env.PORT;
// app.listen(PORT,(err)=> err ?
// console.log(err) : console.log("server is running"));


// const PORT=process.env.PORT;
app.listen(process.env.PORT, () => {
  console.log(`Server listening at http://localhost:${port}`);
});