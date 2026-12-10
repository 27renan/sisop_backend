import prismaClient from '../../prisma';

class ListUnidadesService {
  async execute() {
    try {
      const unidades = await prismaClient.unidade.findMany({
        select: {
          cd_unidade: true,
          sigla: true,
          nome: true,
          endereco: true,
          cidade: true,
          bairro: true,
          numero: true,
          estado: true,
        },
        orderBy: {
          sigla: 'asc',
        },
      });

      return unidades;
    } catch (error) {
      console.error('Unidades não encontradas', error);
      throw error;
    }
  }
}

export { ListUnidadesService };
