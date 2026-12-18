import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateScholarshipDto } from './dto/create-scholarship.dto';
import { UpdateScholarshipDto } from './dto/update-scholarship.dto';

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  description: string;
  destinationCountry: string;
  degreeLevel: string;
  fundingType: string;
  eligibilityRequirements: string;
  applicationDeadline: string;
  officialApplicationUrl: string;
  lastVerifiedAt: string | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class ScholarshipsService {
  private scholarships: Scholarship[] = [];

  // CREATE scholarship
  create(dto: CreateScholarshipDto): Scholarship {
    const now = new Date().toISOString();

    const scholarship: Scholarship = {
      id: randomUUID(),
      ...dto,
      lastVerifiedAt: dto.lastVerifiedAt ?? null,
      isPublished: dto.isPublished ?? false,
      createdAt: now,
      updatedAt: now,
    };

    this.scholarships.push(scholarship);

    return scholarship;
  }

  // GET all published scholarships
  findAll(includeUnpublished = false): Scholarship[] {
    if (includeUnpublished) {
      return this.scholarships;
    }

    return this.scholarships.filter(
      (scholarship) => scholarship.isPublished,
    );
  }

  // GET one scholarship by ID
  findOne(id: string): Scholarship {
    const scholarship = this.scholarships.find(
      (item) => item.id === id,
    );

    if (!scholarship) {
      throw new NotFoundException(
        `Scholarship with ID ${id} not found`,
      );
    }

    return scholarship;
  }

  // UPDATE scholarship
  update(
    id: string,
    dto: UpdateScholarshipDto,
  ): Scholarship {
    const scholarship = this.findOne(id);

    Object.assign(scholarship, dto, {
      updatedAt: new Date().toISOString(),
    });

    return scholarship;
  }

  // DELETE scholarship
  remove(id: string): void {
    const index = this.scholarships.findIndex(
      (item) => item.id === id,
    );

    if (index === -1) {
      throw new NotFoundException(
        `Scholarship with ID ${id} not found`,
      );
    }

    this.scholarships.splice(index, 1);
  }
}
