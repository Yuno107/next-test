/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsNumber, Min, Length } from 'class-validator';

export class CreateMataKuliahDto {
  @IsString({ message: 'Kode harus berupa teks' })
  @Length(1, 10, { message: 'Kode harus terdiri dari 1 hingga 10 karakter' })
  kode: string;

  @IsString({ message: 'Nama tidak boleh kosong' })
  nama: string;

  @IsNumber({}, { message: 'SKS harus berupa angka' })
  @Min(1, { message: 'SKS harus minimal 1' })
  sks: number;

  @IsString({ message: 'Semester harus berupa teks' })
  semester: string;

  @IsString({ message: 'Jurusan harus berupa teks' })
  jurusan: string;
}