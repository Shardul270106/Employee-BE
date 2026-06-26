let express=require("express");
let router=express.Router();
let employeeController=require("../controllers/employeeController");

router.post("/addemployee",employeeController.addEmployee);
router.get("/getemployee",employeeController.getEmployee);
router.put("/updateemployee/:id",employeeController.updateEmployee);
router.delete("/deleteemployee/:id",employeeController.deleteEmployee);

module.exports=router;