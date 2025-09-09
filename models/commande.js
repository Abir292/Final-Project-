const mongoose=require("mongoose");
const schema=mongoose.Schema;

const commandeSchema = new schema({
  img:String,
  nameuser:String,
  productname:String,
  id_product:String,
  qte:Number,
  total_price:String,
  date:String,
  status:String,


});

const Commande = mongoose.model('Commande', commandeSchema);
module.exports=Commande