import type { ExampleEntity, ExampleRepository } from '@/repositories/example.repository';

export class ExampleService {
  constructor(private readonly exampleRepository: ExampleRepository) {}

  public async getExampleById(id: string): Promise<ExampleEntity | null> {
    return await this.exampleRepository.getById(id);
  }
}
