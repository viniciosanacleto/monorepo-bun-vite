import { db } from '@/infra/db/client';

export type ExampleEntity = {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
};

export class ExampleRepository {
  public async getById(id: string): Promise<ExampleEntity | null> {
    return await db.select().from('examples').where('id', id).first();
  }
}
