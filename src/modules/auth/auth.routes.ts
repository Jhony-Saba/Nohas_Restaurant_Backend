
import { Router } from "express";

import * as authController from "./auth.controller.js";
// import { authenticate } from "../../middleware/authenticate.middleware.js";

const authRouter = Router();

// Public routes
authRouter.post("/register",print);
authRouter.post("/login",print );
authRouter.post("/forgot-password",print );
authRouter.post("/reset-password",print );
authRouter.post("/verify-email",print );

// Authentication routes
authRouter.post("/logout",print );
authRouter.post("/refresh",print );
authRouter.get("/me",print );

export default authRouter;

function print(){console.log("hello");}
