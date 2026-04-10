import express from "express";
import { assignTask, createProject, createTask, createUser, getTaskCounts, getTasks, updateTaskStatus } from "../controllers/userController.js";
const router = express.Router();

router.post("/users", createUser);

router.post("/users/:userId/projects", createProject);

router.post("/users/:projectId/tasks", createTask);

router.post("/users/assignTask", assignTask);

router.patch("/users/updateTaskStatus/:taskId", updateTaskStatus);

router.get("/users/tasks", getTasks);

router.get("/users/taskCounts", getTaskCounts)


export default router;
