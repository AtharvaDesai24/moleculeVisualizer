const exp=require("express");
const app=exp();
const port=3000;
const ejs=require("ejs");
const path=require("path");
app.set('view engine', 'ejs');
//const methodOver=require("method-override");
app.use(exp.urlencoded({extended:true}));
//app.use(methodOver("_method"));
app.set("views",path.join(__dirname,"views"));

app.use(exp.static("public"));
app.use(exp.static(path.join(__dirname,'public')));
const ejsMate=require("ejs-mate");
app.engine("ejs",ejsMate);
const mongoose=require("mongoose");
const Compound=require("./model/info_schema");
const ThreeD=require("./model/3D_schema");
const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));
const { error } = require("console");
const { code } = require("three/tsl");


/*TITLE*/

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/ChemProj");
    }
    main().then(()=>{
        console.log("connected");
    }).catch((err)=>{
        console.log(err);
    });




app.listen(port,()=>{
    console.log("Hey i am listening...");
}
)

app.get("/chem",async (req,res)=>{
   
   let data= await Compound.find();
    let {compName,mole_weight,mol_formula,iupac,mole_img,info,id}=data;
    let data2=await ThreeD.find();

    res.render("Mainpage.ejs",{ data ,data2});
})

app.get("/chem/:id",async(req,res)=>{
     console.log(req.params.id);
    let id=req.params.id;
   let data=await Compound.findById(id);
   console.log(data);
 





   let {compName,mole_weight,mol_formula,iupac,mole_img,info}=data;
 
   res.render("InfoPage.ejs",{data ,id});

   
});


app.get("/chem/:id/3d",async(req,res)=>{


 let info= await Compound.findById(req.params.id);
 
console.log(info);
let {compName,id}=info;
let name=compName.trim();
console.log(compName);
    res.render(`${name}.ejs`,{compName,id});
  


})



/*app.get("/vin",async(req,res)=>{
    let pcl=await Compound.findById("67d9ca9baf6fc8516401d4ce");
    console.log(pcl);
    pcl.compName="PCl5";
    pcl.save().then((data)=>{
        console.log(data);
    }).catch((err)=>{
    console.log(err);
    })
    res.send("hi");
    
})
*/




/*
ThreeD.insertMany([
    

    {compName:'Water' ,Banner:'https://watershapes.com/wp-content/uploads/2024/11/H2O-graphic-.jpg'},
    { compName:  'ATP'  , Banner:"https://homework.study.com/cimages/multimages/16/adenosine-triphosphate-anion-3d-balls3559793892201155799.png"}
    ,
    { compName:  'Alkane'  ,Banner:"https://www.shutterstock.com/shutterstock/videos/3639964415/thumb/1.jpg?ip=x480" }
    ,      
    { compName:  ' PCI5'  ,Banner:"https://www.dlt.ncssm.edu/tiger/diagrams/Molecule_3D_stills/PCl5_3D.jpg"}
    ,
     { compName:  ' pyridoxine'  ,Banner:"https://media.istockphoto.com/id/1392130961/vector/vitamin-gold-shining-pill-capsule-icon-nutrition-sign-vector-concept-the-power-of-vitamin-b6.jpg?s=612x612&w=0&k=20&c=IScuLpQyjhJc60qYJBIPixp5Cg_QsVpTWnsTxztN2yk=" }
        ,
    { compName:  'Riboflavin'  ,Banner:"https://static.vecteezy.com/system/resources/previews/007/784/834/non_2x/vitamin-b2-riboflavin-water-drops-capsule-on-an-orange-background-vitamin-complex-with-chemical-formula-information-medical-poster-illustration-vector.jpg"}
        ,
     { compName:  'DNA'  ,Banner:"https://media.istockphoto.com/id/1297146235/photo/blue-chromosome-dna-and-gradually-glowing-flicker-light-matter-chemical-when-camera-moving.jpg?s=612x612&w=0&k=20&c=yjSdodXRBvtwzOYtQTqetnn3b4wWDNpF6keupxqxric=" }

            ,
    { compName:  'Glucose'  ,Banner:"https://img.freepik.com/premium-photo/glucose-dextrose-dglucose-molecule-molecular-model-3d-rendering_979013-322.jpg?w=360"}

            ,
    { compName: 'Caffeine molecule'  ,Banner:"https://t3.ftcdn.net/jpg/11/85/92/56/360_F_1185925609_5dlyYkoMhb7ZJQfijHJPxJxPzBNf7fiE.jpg"}

        ,
      { compName:  'Graphene'  ,Banner:"https://st2.depositphotos.com/3228285/6012/i/450/depositphotos_60125879-stock-photo-graphene-molecular-structure.jpg"}
      
      ,
       { compName:  'CNT'  ,Banner:"https://news.rice.edu/sites/g/files/bxs2656/files/inline-images/63537841_l_normal_none.jpg"}
        ,
      { compName:  'Di methyl ether'  ,Banner:"https://upload.wikimedia.org/wikipedia/commons/6/65/Dimethyl_ether_3D_ball.png"}
    ]).then((data)=>{
        console.log(data);
    }).catch((err)=>{
        console.log(err);
    });






*/


/*
Compound.insertMany([
    


    { compName:  'ATP'  , mole_weight:  ' 507.18 g/mol   '  ,  mol_formula:  ' C10H16N5O13P3 ' , mole_img: ' https://upload.wikimedia.org/wikipedia/commons/e/e7/ATP_3D_rotation_animation.gif ' , iupac: '(2R,3S,4R,5R)-5-(6-amino-9H-purin-9-yl)-3,4-dihydroxyoxolan-2 yl]methoxy}(hydroxy)phosphoryl)oxy   ' ,  info:' Adenosine triphosphate (ATP) is the primary energy currency of cells, storing and transferring energy, and is composed of adenine, ribose, and three phosphate groups. the primary energy-carrying molecule in cells, acting as the "energy currency" by capturing and releasing energy for various cellular processes  '}
    ,
    { compName:  'Alkane'  , mole_weight:  ' molecular wt. depends on the size of molecule  '  ,  mol_formula:  'general formula for alkanes is CₙH₂ₙ₊₂.   ', mole_img: ' https://i.makeagif.com/media/4-04-2022/SGVoYf.gif  ' , iupac: ' Alkane  ' ,  info:' An alkane is defined as a compound consisting of carbon and hydrogen atoms bonded together by single carbon-carbon and carbon-hydrogen bonds. Alkanes are also known as saturated hydrocarbons due to their maximum single bond capacity, with the formula CnH2n+2 for noncyclic structures. Alkanes are important raw materials of the chemical industry and the principal constituent of gasoline and lubricating oils. Natural gas mainly contains methane and ethane and is used for heating and cooking purposes and for power utilities (gas turbines). '}
    ,      
    { compName:  ' PCI5'  , mole_weight:  ' approximately 208.24 g/mol  '  ,  mol_formula:  'PCl5   ' , mole_img: ' https://www.dlt.ncssm.edu/core/Chapter9-Bonding_and_Geometry/Chapter9-Animations/Molecular_anim_gifs/PCl5_anim.gif  ' , iupac: 'pentachloro-λ5-phosphane   ' ,  info:' Phosphorus pentachloride is the chemical compound with the formula PCl5. It is one of the most important phosphorus chlorides/oxychlorides, others being PCl3 and POCl3. PCl5 finds use as a chlorinating reagent. It is used as a chlorinating agent. It is used for the manufacture of penicillin and cephalosporin in the pharmaceutical industry. Used to produce acid chlorides. Used as a chlorinating agent and catalyst in making organic chemicals, intermediates, dyestuffs, etc '}
    ,
     { compName:  ' pyridoxine'  , mole_weight:  ' 169.18 g/mol   '  ,  mol_formula:  '  C8H11NO3' , mole_img: "https://i.pinimg.com/originals/29/81/44/298144100af0dcd57636f02382c5ac5b.gif" , iupac: ' 4,5-bis(hydroxymethyl)-2-methylpyridin-3-ol  ' ,  info:' Vitamin B6, also called pyridoxine, is one of 8 B vitamins. All B vitamins help the body convert food (carbohydrates) into fuel (glucose), which is used to produce energy. These B vitamins, often referred to as B-complex vitamins, also help the body metabolize fats and protein. Vitamin B6 (pyridoxine) is a water-soluble substance that converts inside the body into essential coenzymes for more than 100 enzymes in the human body  '}
        ,
    { compName:  'Riboflavin'  , mole_weight:  ' approximately  376.36 g/mol   '  ,  mol_formula:  ' C17H20N4O6  ' , mole_img:' https://upload.wikimedia.org/wikipedia/commons/7/74/Riboflavin_molecule_animated.gif  ' , iupac: ' 7,8-dimethyl-10-(D-ribo-2,3,4,5-tetrahydroxypentyl )isoalloxazine  ' ,  info:' Riboflavin, also known as vitamin B2, is a water-soluble vitamin crucial for body growth, red blood cell production, and energy release from proteins. Its found in various foods and is often added to fortified foods like breads and cereals. They are needed in small amounts only and are usually available in the foods that you eat. Riboflavin (vitamin B 2) is needed to help break down carbohydrates, proteins, and fats. It also makes it possible for oxygen to be used by your body  '}
        ,
     { compName:  'DNA'  , mole_weight:  ' approximately 330 g/mol  ' ,  mol_formula:  ' C₁₀H₁₆N₅O₁₃P₃. ' , mole_img: ' https://upload.wikimedia.org/wikipedia/commons/0/0c/DNA_animation.gif ' , iupac: ' Does not have a IUPAc name ' ,  info:" DNA, or deoxyribonucleic acid, is the genetic material found in most living organisms, containing the instructions for an organism's development, survival, and reproduction, and is shaped like a double helix. is the molecule that carries genetic information for the development and functioning of an organism. DNA is made of two linked strands that wind around each other to resemble a twisted ladder — a shape known as a double helix."}

            ,
    { compName:  'Glucose'  , mole_weight:  ' approximately 180.16 g/mol   '  ,  mol_formula:  '  C6H12O6' , mole_img: ' https://i.imgur.com/CkZkvaY.gif ' , iupac: '(3R,4S,5S,6R)-6-(hydroxymethyl)-2-[(2S,3S,4S,5R)-3,4,5,6-tetrahydroxy-2 (hydroxymethyl)oxan-2-yl]oxane-2,3,4,5-tetrol' ,  info:` Glucose, a simple sugar (monosaccharide) with the chemical formula C6H12O6, is the primary source of energy for the body's cells, derived from the foods we eat and stored as glycogen for later use. It is found in fruits and honey and is the major free sugar circulating in the blood of higher animals. It is the source of energy in cell function, and the regulation of its metabolism is of great importance (see fermentation; gluconeogenesis) Glucose is a 6-carbon structure with the chemical formula C6H12O6. Carbohydrates are ubiquitous energy sources for every organism worldwide and are essential to fuel aerobic and anaerobic cellular respiration in simple and complex molecular forms. '`}

            ,
    { compName: 'Caffeine molecule'  , mole_weight:  '  194.19 g/mol'  ,  mol_formula:  'C8H10N4O2   ' , mole_img: ' https://www.shutterstock.com/shutterstock/videos/15163186/thumb/1.jpg?ip=x480  ' , iupac: ' 1,3,7-trimethylpurine-2,6-dione  ' ,  info:' Caffeine is a natural stimulant, a psychoactive drug, and a methylxanthine found in coffee, tea, cocoa, and other plants, that stimulates the central nervous system, increasing alertness and energy. Caffeine is a trimethylxanthine in which the three methyl groups are located at positions 1, 3, and 7. A purine alkaloid that occurs naturally in tea and coffee. It has a role as a central nervous system stimulant, an EC  '}

        ,
      { compName:  'Graphene'  , mole_weight:  'approximately 12.01 g/mol'  ,  mol_formula:  `doesn't have a specific molecular formula   `, mole_img: ' https://upload.wikimedia.org/wikipedia/commons/1/1a/Graphite_stereo_animation.gif ' , iupac: 'The IUPAC (International Union of Pure and Applied Chemistry) advises using the term "graphite"' ,  info:' Graphene, a single-atom-thick sheet of carbon atoms arranged in a honeycomb lattice, is known for its exceptional strength, flexibility, and conductivity, making it a promising material for various applications. Graphene, a single-atom-thick layer of carbon atoms arranged in a honeycomb lattice, is used in various fields due to its exceptional properties like high strength, flexibility, and electrical conductivity, including electronics, energy storage, and biomedical applications '}
      
      ,
       { compName:  'CNT'  , mole_weight:  ' approximately 12.01 g/mol per carbon atom   '  ,  mol_formula:  'CxHy (where x and y are variable)  ' , mole_img: ' https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Kohlenstoffnanoroehre_Animation.gif/640px-Kohlenstoffnanoroehre_Animation.gif ' , iupac: 'Does not have a IUPAc name' ,  info:' Carbon nanotubes (CNTs), also known as carbon nanotubes, are one-dimensional, cylindrical structures composed of carbon atoms arranged in a hexagonal lattice, exhibiting exceptional properties like high strength and conductivity, leading to diverse applications. energy storage, device modelling, automotive parts, boat hulls, sporting goods, water filters, thin-film electronics, coatings, actuators and electromagnetic shields '}
        ,
      { compName:  'Di methyl ether'  , mole_weight:  ' approximately 46.07 g/mol   '  ,  mol_formula:  'C2H6O  ' , mole_img: '  https://userscontent2.emaze.com/images/3e563ec3-0e8f-413f-9fbe-04719f7f0ca1/02d0bff0ac77fb41535ad90e79cc7411.gif' , iupac: ' methoxymethane. ' ,  info:` Dimethyl ether (DME), also known as methoxymethane, is a colorless gas, the simplest aliphatic ether, with the chemical formula CH3OCH3. It's used as a refrigerant, aerosol propellant, and a potential clean-burning fuel alternative. Dimethyl ether (DME), a colorless gas, is the simplest aliphatic ether. Also called methyl ether, it is currently produced by dehydrating methanol; but researchers have an eye on it for sustainable production from biogenic methane or biomass derived from cellulose or ligninKon kayte`}
    ]).then((data)=>{
     console.log(data);
    }).catch((err)=>{
     console.log(err);
    });*/

  