const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const testSchema = require("./models/testSchema")
const app = express()
app.use(cors())
 app.use(express.json())

 const port= 5000
 const db_url = "mongodb+srv://project:project1@cluster0.6ipy4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

 mongoose.connect(db_url)
 .then(()=>console.log("db_connected"))
 .catch((err)=>console.log(err))

 app.post("/add", async(req,res)=>{
    const data = req.body
    try{
   await testSchema.create(data)
   return res.status(200).json({success:true})
    }catch(err){
        return res.status(500).json({success:false})
    }
 })

 app.get("/get",async(req,res)=>{
    const data = await testSchema.find()
    try{
    return res.status(200).json({success:true, data:data})
    }catch(err){
        console.log(err)
    }
 })

 app.delete("/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;
        //frontend
        //  const res = await axios.delete(`http://localhost:5000/delete/${id}`);
        const deletedData = await testSchema.findByIdAndDelete(id);
        return res.status(200).json({
            success: true,
            message: "Data deleted successfully",
            data: deletedData,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
});

 app.post("/login", async (req,res)=>{
    const {userName,password} = req.body
    try{
        if (userName=="test" && password=="test"){
            return res.status(200).json({
                success:true
            })
        }
        else {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    }catch(err){
         return res.status(500).json({
                success:false
            })
    }
 })

 app.listen(port, ()=>{
    console.log("port running 5000")
 })