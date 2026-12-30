import express from "express";
import userController from "../controller/userController.js";
import auth from "../middleware/checkAuth.js";

const router = express.Router();

router.post("/add", userController.add);

router.get("/AllUser", userController.getAllUser);

router.post("/Login", userController.login);

router.get("/authLogin", auth, userController.authLogin);

router.delete("/delete", auth, userController.deleteUser);

router.patch("/update", auth, userController.updateUser);

router.get("/logOut", auth, userController.logout);

export default router;
