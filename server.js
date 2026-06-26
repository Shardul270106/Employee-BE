require("dotenv").config();
let express=require("express");
let cors=require("cors");
let employeeRoutes=require("./routes/employeeroutes");
let app=express();
app.use(cors());
app.use(express.json());
app.use("/",employeeRoutes);

let port=process.env.PORT || 5000;
app.listen(port,()=>
{
    console.log(`server is running on port ${port}`);
})