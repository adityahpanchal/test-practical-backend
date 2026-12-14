import { Employee } from "../models/employee.model";
import { Request, Response } from "express";

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const { name, email, designation } = req.body;
    const newEmployee = new Employee({ name, email, designation });
    await newEmployee.save();
    res.status(201).json(newEmployee);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export const getEmployees = async (_req: Request, res: Response) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}