import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import dotenv from "dotenv";

dotenv.config();
const seconds = 60
const minutes = 60
const hours = 24

const SECRET = process.env.JWT_SECRET;

export const generateToken = (parametro: string): string => {
  try {
    if (!SECRET) {
      throw new Error('Chave secreta JWT não está definida');
    }
    if(!parametro) {
      throw new Error('Não Autorizado');
    }
    const expiration = (minutes * seconds) * hours;
    const tokenJwt = jwt.sign(
      { parametro },
      SECRET,
      {expiresIn: expiration}
    );

    return tokenJwt;
  } catch (error) {
    throw new Error('Erro ao gerar token');
  }
};


export const verifyToken = (token: string) => {
  try {
    if (!SECRET) {
      throw new Error('Chave secreta JWT não está definida');
    }
    const decoded = jwt.verify(token, SECRET);
    
    return decoded;
  } catch (error) {
    return null;
  }
};


export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  try{
    if (!SECRET) {
      return res.status(500).json({ message: 'Chave secreta JWT não está definida' });
    }
    const authHeader = req.headers['access-token'];
    if(!authHeader) {
      return res.status(401).json({ message: 'Token de acesso requerido' });
    }

    const tokenDecoded = jwt.verify(authHeader as string, SECRET);

    if (
      typeof tokenDecoded !== 'object' ||
      tokenDecoded === null ||
      !('parametro' in tokenDecoded)
    ) {
      return res.status(401).json({ message: 'Token inválido' });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido" });
  } 
};

