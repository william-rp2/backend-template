import { Router } from "express";
import ExempleController from "./controllers/exemple.controller";

const router = Router();

router.use("/exemple", ExempleController());

export default router;