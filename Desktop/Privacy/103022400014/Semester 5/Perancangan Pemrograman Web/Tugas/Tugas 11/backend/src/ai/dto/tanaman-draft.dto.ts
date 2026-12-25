import { Transform } from 'class-transformer';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class TanamanDraftDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Teks harus berupa tulisan.' })
  @MinLength(5, { message: 'Teks minimal 5 karakter.' })
  @MaxLength(500, { message: 'Teks maksimal 500 karakter.' })
  text: string;
}
