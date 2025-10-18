import { Request, Response, Router } from "express";
import ExempleService from "../services/exemple.service";
import { authenticateToken, generateToken } from "../middleware/token";

const router = Router();
const exempleService = new ExempleService();

/**
 * @openapi
 * /exemple/create:
 *   post:
 *     summary: Cria um novo usuário
 *     tags:
 *       - Exemple
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *             required:
 *               - email
 *               - password
 *     responses:
 *       200:
 *         description: Usuário criado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 email:
 *                   type: string
 *                 password:
 *                   type: string
 */
router.post("/create", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await exempleService.createUser(email, password);
    return res.status(200).json(user);
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "Erro interno do servidor", error: error.message });
  }
});

/**
 * @openapi
 * /exemple/login:
 *   get:
 *     summary: Realiza login e retorna token no header
 *     tags:
 *       - Exemple
 *     parameters:
 *       - in: query
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: password
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Login realizado com sucesso. Token retornado no header Access-Token
 *         headers:
 *           Access-Token:
 *             description: JWT gerado
 *             schema:
 *               type: string
 */
router.get("/login", (req: Request, res: Response) => {
  try {
    const { email, password } = req.query;
    const token = generateToken(email as string);
    res.setHeader("Access-Token", `${token}`);
    return res.status(200).json({ message: "Login realizado com sucesso", email, password });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "Erro interno do servidor", error: error.message });
  }
});

/**
 * @openapi
 * /exemple/param/{name}:
 *   get:
 *     summary: Endpoint protegido que retorna uma mensagem com o nome
 *     tags:
 *       - Exemple
 *     parameters:
 *       - in: path
 *         name: name
 *         required: true
 *         schema:
 *           type: string
 *     security:
 *       - AccessToken: []
 *     responses:
 *       200:
 *         description: Mensagem com o nome
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Token inválido ou ausente
 */
router.get("/param/:name", authenticateToken, (req: Request, res: Response) => {
  try {
    const { name } = req.params;
    return res.status(200).json({ message: `Olá, ${name}! Este é um endpoint protegido.` });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "Erro interno do servidor", error: error.message });
  }
});

export default function ExempleController() {
  return router;
}
