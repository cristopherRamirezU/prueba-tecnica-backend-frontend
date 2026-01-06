import { IsString, IsNumber, IsOptional, IsDateString } from 'class-validator';

export class CreateRecordDto {
  @IsString()
  sourceId: string;

  @IsDateString()
  date: string;

  @IsString()
  category: string;

  @IsNumber()
  amount: number;

  @IsString()
  status: string;

  @IsOptional()
  @IsString()
  description?: string;
}
