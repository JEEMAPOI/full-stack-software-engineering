 import { Controller, Get, Query, Param, Post, Body } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

@Controller('api/communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.getAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.communitiesService.getById(id);
  }

  @Post()
  create(@Body() body: { name: string; description: string; type: string }) {
    return this.communitiesService.create(body);
  }
}