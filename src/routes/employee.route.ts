import { Router } from "express"
import { createEmployee, getEmployees } from "../controllers/employee.controller";

const employeeRouter = Router()

employeeRouter.get("/", getEmployees);
employeeRouter.post("/", createEmployee);

export default employeeRouter