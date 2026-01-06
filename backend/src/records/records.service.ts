import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RecordEntity } from './record.entity';
import { extractPdfData } from '../ingest/pdf.service';
import { normalizeLine } from '../ingest/normalize.util';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class RecordsService {
  constructor(
    @InjectRepository(RecordEntity)
    private readonly repo: Repository<RecordEntity>,
  ) {}

  async importFromPdf() {
    const pdfPath = path.join(process.cwd(), '../data/data.pdf');

    const text = await extractPdfData(pdfPath);

    const lines = text
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.startsWith('INV-'));

    //  Guardar RAW
    fs.writeFileSync('raw.json', JSON.stringify(lines, null, 2));

    const normalized = lines.map((line, index) => {
      const record = normalizeLine(line, index);

      return {
        ...record,
        description: record.description ?? undefined,
      };
    });

    //  Guardar NORMALIZED
    fs.writeFileSync('normalized.json', JSON.stringify(normalized, null, 2));

    let inserted = 0;
    let updated = 0;

    for (const data of normalized) {
      const existing = await this.repo.findOne({
        where: { sourceId: data.sourceId },
      });

      if (existing) {
        await this.repo.update(existing.id, data);
        updated++;
      } else {
        await this.repo.save(data);
        inserted++;
      }
    }

    return {
      total: normalized.length,
      inserted,
      updated,
    };
  }

  findAll() {
    return this.repo.find({ order: { date: 'DESC' } });
  }

  create(dto: Partial<RecordEntity>) {
    return this.repo.save(dto);
  }

  async update(id: number, dto: Partial<RecordEntity>) {
    await this.repo.update(id, dto);
    return this.repo.findOne({ where: { id } });
  }

  async remove(id: number) {
    const record = await this.repo.findOne({ where: { id } });
    if (!record) return null;
    await this.repo.remove(record);
    return { deleted: true };
  }
}
