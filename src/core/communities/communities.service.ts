 import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  getAll(search?: string): Community[] {
    if (search) {
      return this.communities.filter((community) =>
        community.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return this.communities;
  }

  getById(id: string): Community {
    const community = this.communities.find(
      (community) => community.id === id,
    );

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  create(data: Omit<Community, 'id' | 'createdAt'>): Community {
    const community: Community = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}