
import express from "express";
import cors from "cors";
import dns from  "node:dns";
dns.setServers(["1.1.1.1", "1.0.0.1"]);
const app = express();

app.use(express.json());
app.use(cors());
app.get("/",(req,res)=>{
  res.status(209).json({message:"Hello World!"})


})
app.listen(3000, () => {
  console.log("http://localhost:3000");
});

