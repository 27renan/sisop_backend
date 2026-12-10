import { Request, Response } from 'express';
import { EditUserSenhaService } from '../../services/user/EditUserSenhaService';

class EditUserSenhaController {
  async handle(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id || Array.isArray(id)) {
        return res.status(400).json({
          error: 'ID do usuário inválido.',
        });
      }

      const editUserSenhaService = new EditUserSenhaService();

      const usuario = await editUserSenhaService.execute({
        id,
        ...req.body,
      });

      return res.status(200).json(usuario);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        error: 'Erro ao editar a senha do usuário',
      });
    }
  }
}

export { EditUserSenhaController };
