import { IsString, IsNumber, IsNotEmpty, MinLength } from 'class-validator';

export class CreateServiceDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  category!: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  description!: string;

  @IsNumber()
  @IsNotEmpty()
  price!: number;
}
