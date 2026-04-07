import express from "express";
import {registerUser,loginUser, getCurrentUser, updateProfile, updatePassword} from "../controller/userController.js";
import authMiddleware from "../middlewares/auth.js";


const userRouter = express.Router();

// Define your user-related routes here
userRouter.get("/", (req, res) => {
    res.send("User route is working");
});

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

userRouter.get("/me", authMiddleware, getCurrentUser);
userRouter.put("/profile", authMiddleware, updateProfile);
userRouter.put("/password", authMiddleware, updatePassword);

export default userRouter;