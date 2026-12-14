import { Router } from "express";
import taskRoutes from "./task.route";
import employeeRoutes from "./employee.route";

const router = Router();
router.get("/health", (_req, res) => res.json({ ok: true }));
router.use("task", taskRoutes);
router.use("/employee", employeeRoutes);

export default router;
