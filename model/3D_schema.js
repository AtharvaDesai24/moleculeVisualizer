const { name } = require("ejs");
const mongoose=require("mongoose");
let Schema=mongoose.Schema;


Three_DSchema=new Schema({

    compName:{
        type:String,
        required:true
    },
    Banner:{
        type:String,
        required:true
    } 
});

ThreeD=mongoose.model("3D",Three_DSchema);
module.exports=ThreeD; 