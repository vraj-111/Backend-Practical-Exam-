import express from "express";
import userController from "../controller/userController.js";
import auth from "../middleware/checkAuth.js";

const router = express.Router();

router.post("/add", userController.add);

router.post("/Login", userController.login);

router.get("/authLogin", auth, userController.authLogin);

router.delete("/delete", auth, userController.deleteUser);

router.put("/update", auth, userController.update);

router.patch("/update", auth, userController.update);

router.post("/logOut", auth, userController.logout);

router.post("/logOutAll", auth, userController.logoutAll);

export default router;