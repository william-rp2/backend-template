import { prisma } from "../connection";
import { UserModel } from "../models/user.model";

export class ExempleRepository {
  
  async createUser(email: string, password: string): Promise<UserModel> {
    const pularParaExemplo = true;
    if(pularParaExemplo) return {id: 1, email, password};

    const user = await prisma.users.create({
      data: {
        email,
        password
      }
    });
    return user;
  }
}