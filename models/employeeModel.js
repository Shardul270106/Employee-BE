let {MongoClient,ObjectId}=require("mongodb");

let url=process.env.MONGO_URL;

let addEmployee=(obj,res)=>
{
    let client =new MongoClient(url);
    client.connect();
    let db=client.db("employeeDB");
    let collec=db.collection("employees");
    collec.insertOne(obj)
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

let getEmployee=(res)=>
{
    let client=new MongoClient(url);
    client.connect();
    let db=client.db("employeeDB");
    let collec=db.collection("employees");
    collec.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

let updateEmployee=(id,obj,res)=>
{
    let client =new MongoClient(url);
    client.connect();
    let db=client.db("employeeDB");
    let collec=db.collection("employees");;
    collec.updateOne({_id:new ObjectId(id)},{$set:obj})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

let deleteEmployee=(id,res)=>
{
    let client =new MongoClient(url);   
    client.connect();
    let db=client.db("employeeDB");
    let collec=db.collection("employees");;
    collec.deleteOne({_id:new ObjectId(id)})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}    

module.exports={addEmployee,getEmployee,updateEmployee,deleteEmployee};



