import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

import { ScholarshipsService } from './scholarships.service';
import { CreateScholarshipDto } from './dto/create-scholarship.dto';
import { UpdateScholarshipDto } from './dto/update-scholarship.dto';

@Controller('scholarships')
export class ScholarshipsController {
  constructor(
    private readonly scholarshipsService: ScholarshipsService,
  ) {}

  // POST /scholarships
  @Post()
  create(@Body() dto: CreateScholarshipDto) {
    return this.scholarshipsService.create(dto);
  }

  // GET /scholarships
  @Get()
  findAll() {
    return this.scholarshipsService.findAll();
  }

  // GET /scholarships/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.scholarshipsService.findOne(id);
  }

  // PATCH /scholarships/:id
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateScholarshipDto,
  ) {
    return this.scholarshipsService.update(id, dto);
  }

  // DELETE /scholarships/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    this.scholarshipsService.remove(id);
  }
}
