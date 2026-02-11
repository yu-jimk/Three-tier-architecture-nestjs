import {
  IsNotEmpty,
  IsString,
  IsBoolean,
  MaxLength,
  MinLength,
  IsOptional,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateTodoDto {
  @Transform(({ value }: { value?: string }) => value?.trim())
  @IsOptional()
  @IsNotEmpty({ message: 'タイトルは必須です' })
  @IsString()
  @MinLength(1, { message: 'タイトルは1文字以上必要です' })
  @MaxLength(100, { message: 'タイトルは100文字以内で入力してください' })
  readonly title?: string;

  @IsOptional()
  @IsBoolean()
  readonly completed?: boolean;
}
