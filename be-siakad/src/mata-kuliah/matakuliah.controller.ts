import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { MataKuliahService } from './matakuliah.service';
import { CreateMataKuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMataKuliahDto } from './dto/update-matakuliah.dto';

@Controller('mata-kuliah')
export class MataKuliahController {
  constructor(private readonly service: MataKuliahService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':kode')
  findOne(@Param('kode') kode: string) {
    const mk = this.service.findOne(kode);
    if (!mk) {
      throw new NotFoundException(
        `Mata Kuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    return mk;
  }

  @Post()
  create(@Body() dto: CreateMataKuliahDto) {
    return this.service.create(dto);
  }

  @Put(':kode')
  update(@Param('kode') kode: string, @Body() dto: UpdateMataKuliahDto) {
    const updated = this.service.update(kode, dto);
    if (!updated) {
      throw new NotFoundException(
        `Mata Kuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    return updated;
  }

  @Delete(':kode')
  remove(@Param('kode') kode: string) {
    const deleted = this.service.remove(kode);
    if (!deleted) {
      throw new NotFoundException(
        `Mata Kuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    return deleted;
  }
}