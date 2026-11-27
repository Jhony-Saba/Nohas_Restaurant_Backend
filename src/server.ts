
import express from "express";
import cors from "cors";
import dns from  "node:dns";
import  authRouter   from "./modules/auth/auth.routes.js";
import { router as userRouter} from"./modules/users/users.routes.js";
import{router as categoriesRouter} from "./modules/categories/categories.routes.js"
dns.setServers(["1.1.1.1", "1.0.0.1"]);
const app = express();

app.use(express.json());
app.use(cors());
app.use("/auth",authRouter);
app.use("/user",userRouter);
app.use("/categories",categoriesRouter);
app.listen(3000, () => {
  console.log("http://localhost:3000");
});

