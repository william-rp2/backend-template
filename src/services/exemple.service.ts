import { ExempleRepository } from "../repository/exemple.repository";
import { UserModel } from "../models/user.model";



export default class ExempleService {
  private exempleRepository: ExempleRepository;

  constructor() {
    this.exempleRepository = new ExempleRepository();
  }

  async createUser(email: string, password: string): Promise<UserModel> {
    return await this.exempleRepository.createUser(email, password);
  }   
  
}