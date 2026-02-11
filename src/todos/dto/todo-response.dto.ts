import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class TodoResponseDto {
  constructor(partial: Partial<TodoResponseDto>) {
    Object.assign(this, partial);
  }

  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  completed: boolean;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
