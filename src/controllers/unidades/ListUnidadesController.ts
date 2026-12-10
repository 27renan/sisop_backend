import { Request, Response } from 'express';
import { ListUnidadesService } from '../../services/unidades/ListUnidadesService';

class ListUnidadesController {
  async handle(req: Request, res: Response) {
    const listUnidadesService = new ListUnidadesService();
    const unidades = await listUnidadesService.execute();

    return res.json(unidades);
  }
}

export { ListUnidadesController };
