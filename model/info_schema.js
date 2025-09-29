const { name } = require("ejs");
const { default: mongoose } = require("mongoose");
const mogoose=require("mongoose");
const Schema=mongoose.Schema;

ChemSchema=new Schema({

    compName:{
        type:String,
        required:true
    },
    mole_weight:{                     
        type:String,
        required:true
    },
    mol_formula:{
        type:String,
        required:true
    },
    iupac:{
        type:String,
        required:true
    },
    mole_img:{
        type:String,
        required:true
    }
    ,
    info:{
        type:String,
        required:true
    }
});

Compound=mongoose.model("Compound",ChemSchema);
module.exports=Compound;