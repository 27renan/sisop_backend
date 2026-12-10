import { hash, compare } from 'bcryptjs';
import prismaClient from '../../prisma';

interface UpdatePasswordRequest {
  id: string;
  senhaAtual: string;
  novaSenha: string;
}

class EditUserSenhaService {
  async execute({ id, senhaAtual, novaSenha }: UpdatePasswordRequest) {
    try {
      // Verifica se o usuário existe
      const usuario = await prismaClient.user.findUnique({
        where: { id },
      });

      if (!usuario) {
        throw new Error('Usuário não encontrado.');
      }

      // Verifica se a senha atual está correta
      const senhaCorreta = await compare(senhaAtual, usuario.senha);

      if (!senhaCorreta) {
        throw new Error('A senha atual está incorreta.');
      }

      // Criptografa a nova senha
      const senhaCriptografada = await hash(novaSenha, 8);

      // Atualiza a senha no banco de dados
      const usuarioAtualizado = await prismaClient.user.update({
        where: {
          id,
        },
        data: {
          senha: senhaCriptografada,
        },
        select: {
          id: true,
          nome: true,
          email: true,
        },
      });

      return usuarioAtualizado;
    } catch (error) {
      throw new Error('Erro ao atualizar a senha do usuário.');
    }
  }
}

export { EditUserSenhaService };
