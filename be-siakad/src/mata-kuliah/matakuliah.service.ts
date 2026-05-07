import { Injectable } from '@nestjs/common';
import { MataKuliah } from './entities/matakuliah.entity';
import { CreateMataKuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMataKuliahDto } from './dto/update-matakuliah.dto';

@Injectable()
export class MataKuliahService {
  private data: MataKuliah[] = [];

  create(dto: CreateMataKuliahDto): MataKuliah {
    const newMk = new MataKuliah(
      dto.kode,
      dto.nama,
      dto.sks,
      dto.semester,
      dto.jurusan,
    );
    this.data.push(newMk);
    return newMk;
  }

  findAll(): MataKuliah[] {
    return this.data;
  }

  findOne(kode: string): MataKuliah | undefined {
    return this.data.find((mk) => mk.kode === kode);
  }

  update(kode: string, dto: UpdateMataKuliahDto): MataKuliah | null {
    const index = this.data.findIndex((mk) => mk.kode === kode);
    if (index === -1) return null;
    const existing = this.data[index];
    const updated = new MataKuliah(
      dto.kode ?? existing.kode,
      dto.nama ?? existing.nama,
      dto.sks ?? existing.sks,
      dto.semester ?? existing.semester,
      dto.jurusan ?? existing.jurusan,
    );
    this.data[index] = updated;
    return updated;
  }

  remove(kode: string): MataKuliah | null {
    const index = this.data.findIndex((mk) => mk.kode === kode);
    if (index === -1) return null;
    const deleted = this.data[index];
    this.data.splice(index, 1);
    return deleted;
  }
}