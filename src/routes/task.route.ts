import { Router } from "express"
import { createTask, getTasks, updateTaskStatus, deleteTask } from "../controllers/task.controller";

const taskRouter = Router()

taskRouter.get("/", getTasks);
taskRouter.post("/", createTask);
taskRouter.put("/status/:taskId", updateTaskStatus);
taskRouter.delete("/:taskId", deleteTask);

export default taskRouter