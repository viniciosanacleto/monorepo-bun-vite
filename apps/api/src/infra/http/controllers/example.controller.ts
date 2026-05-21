import type { Request, Response } from 'express';

import { ExampleRepository } from '@/repositories/example.repository';
import { ExampleService } from '@/services/example.service';

import { getByIdValidator } from '../validators/example.validator';

const exampleService = new ExampleService(new ExampleRepository());

export class ExampleController {
  public async getExampleById(req: Request, res: Response) {
    const { id } = getByIdValidator.parse(req.params);
    const example = await exampleService.getExampleById(id);
    res.json(example);
  }
}
