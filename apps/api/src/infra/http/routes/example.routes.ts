import { Router } from 'express';

import { ExampleController } from '../controllers/example.controller';

export const exampleRouter = Router();
const exampleController = new ExampleController();

exampleRouter.get('/:id', exampleController.getExampleById);
