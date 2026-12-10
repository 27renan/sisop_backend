import prismaClient from '../../prisma';

interface EditUserRequest {
  id: string;
  nome?: string;
  email?: string;
  role?: 'USER' | 'MANAGER';
  cod_unidade?: number | null;
}

class EditUserService {
  async execute({ id, nome, email, role, cod_unidade }: EditUserRequest) {
    try {
      // 1. Verifica se o usuário existe
      const usuarioExistente = await prismaClient.user.findUnique({
        where: { id },
      });

      if (!usuarioExistente) {
        throw new Error('Usuário não encontrado.');
      }

      // 2. Verifica se o e-mail já está sendo utilizado
      if (email && email !== usuarioExistente.email) {
        const emailExistente = await prismaClient.user.findUnique({
          where: { email },
        });

        if (emailExistente) {
          throw new Error('Este e-mail já está cadastrado.');
        }
      }

      // 3. Valida a unidade, quando informada
      if (cod_unidade !== undefined && cod_unidade !== null) {
        const unidade = await prismaClient.unidade.findUnique({
          where: { cd_unidade: cod_unidade },
        });

        if (!unidade) {
          throw new Error('Unidade não encontrada.');
        }
      }

      // 4. Atualiza somente os campos enviados
      const usuarioAtualizado = await prismaClient.user.update({
        where: { id },
        data: {
          nome: nome,
          email: email,
          role: role,
          cod_unidade: cod_unidade,
        },
        select: {
          id: true,
          nome: true,
          email: true,
          role: true,
          cod_unidade: true,
          unidade: {
            select: {
              nome: true,
              sigla: true,
            },
          },
          createdAt: true,
        },
      });
      return usuarioAtualizado;
    } catch (error) {
      console.error('Erro ao editar um usuario:', error);
      throw error;
    }
  }
}

export { EditUserService };
