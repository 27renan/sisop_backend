import { Request, Response } from 'express';
import { EditUserService } from '../../services/user/EditUserService';

class EditUserController {
  async handle(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id || Array.isArray(id)) {
        return res.status(400).json({
          error: 'ID do usuário inválido.',
        });
      }

      const editUserService = new EditUserService();

      const usuario = await editUserService.execute({
        id,
        ...req.body,
      });

      return res.status(200).json(usuario);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        error: 'Erro ao editar um usuario',
      });
    }
  }
}

export { EditUserController };
