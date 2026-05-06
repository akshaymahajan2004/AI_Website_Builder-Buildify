import express from "express";
import { CreateUserProject, getUserCredits, getUserProject, getUserProjects, purchaseCredits, togglePublish } from "../controllers/userController";
import { protect } from "../middleware/auth";
const userRouter = express.Router();

userRouter.get('/credits',protect, getUserCredits);

userRouter.post('/project',protect, CreateUserProject);

userRouter.get('/project/:projectId',protect, getUserProject);

userRouter.get('/projects',protect, getUserProjects);

userRouter.get('/publish-toggle/:projectId',protect, togglePublish);

userRouter.post('/purchase-credits',protect, purchaseCredits);

export default userRouter;