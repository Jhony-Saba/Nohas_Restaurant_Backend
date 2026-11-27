
import {  Router } from "express";
import type { Request, Response } from "express";
//import * as  from "./users.controller.js";
//import { authenticate } from "../../middleware/authenticate.middleware.js";
//import { authorize } from "../../middleware/authorize.middleware.js";

const router =Router();
// All routes require authentication
//  router.use(authenticate);

// Customer and admin routes
router.get("/profile",print);
router.put("/profile",print);
router.patch("/profile/password",print);

// Admin-only routes
 router.get("/",print);

router.get( "/:id",print);

 router.patch("/:id/role",print);

 router.patch("/:id/status",print);

 router.delete("/:id",print);

export  {router};

function print (req:Request,res:Response){
    res.status(201).json({message:"jhony el king"})
}