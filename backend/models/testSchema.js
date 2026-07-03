const mongoose = require("mongoose")
const testSchemaModel = new mongoose.Schema({
firstName : {
    type : String
},
lastName : {
    type : String
},
age : {
    type : String
},
gender : {
    type : String
},
comapny : {
    type : String
},
},{
timeStamps : true
})
const testSchema = mongoose.model("testSchema",testSchemaModel)
module.exports = testSchema