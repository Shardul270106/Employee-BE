let employeeModel=require("../models/employeeModel");

let addEmployee=(req,res)=>
{
    let obj=
    {
        name:req.body.name,
        department:req.body.department,
        salary:req.body.salary,
        email:req.body.email
    }
    employeeModel.addEmployee(obj,res);
}

let getEmployee=(req,res)=>
{
    employeeModel.getEmployee(res);
}

let updateEmployee=(req,res)=>
{
    employeeModel.updateEmployee(req.params.id,req.body,res);    
}

let deleteEmployee=(req,res)=>
{
    employeeModel.deleteEmployee(req.params.id,res);
}

module.exports={addEmployee,getEmployee,updateEmployee,deleteEmployee};