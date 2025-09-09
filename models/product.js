const mongoose=require("mongoose");
const schema=mongoose.Schema;

const productSchema = new schema({

    name:String,
    img:String,
    price:String,
    categorie:{type:String, default:"all"},
    description:String
});

const Product = mongoose.model('Product', productSchema);
module.exports=Product