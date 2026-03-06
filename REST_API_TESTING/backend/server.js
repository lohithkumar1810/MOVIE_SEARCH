const express =require("express");
const fs=require("fs")

const cors=require("cors")
const app=express()
const port=3000;
app.use(express.json())
app.use(cors());
function readData(){
    const data=fs.readFileSync("./data.json")
    return JSON.parse(data);
}

function writeData(data){
    fs.writeFileSync("./data.json" ,JSON.stringify(data,null,2));
}

app.get("/product",(req,res)=>{
    const product=readData()
    res.json(product)
})



app.post("/product",(req,res)=>{
    const product=readData();
    const newProduct=req.body;
    newProduct.id=product.length>0 ?product[product.length-1].id+1:1;
    product.push(newProduct);
    writeData(product);
    res.json(newProduct);
})

app.put("/product/:id",(req,res)=>{
    const product=readData();
    const id=parseInt(req.params.id);
    const index=product.findIndex(p=>p.id===id);
    if(index===-1){
        return res.json({message:"product not found"});
    }
    product[index]={id,...req.body};
    writeData(product);
    res.json(product[index]);
})

app.delete("/product/:id",(req,res)=>{
    const product=readData();
    const id=parseInt(req.params.id);
    const filteredProducts=product.filter(p=>p.id!==id);

    if(product.length===filteredProducts.length){
        return res.json({message:"meMessage not found"});
    }
    writeData(filteredProducts);
    res.json({message:"Product Deleted"});
})

app.listen(port)
