import { Injectable } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { EntityManager, Repository } from 'typeorm';
import { Item } from './entities/item.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Listing } from './entities/listing.entity';
import { Comments } from './entities/comments.entity';
@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private readonly itemsRepository: Repository<Item>,
    private readonly entityManager: EntityManager,
  ) {}

  async create(createItemDto: CreateItemDto) {
    const listing = new Listing({ ...createItemDto.listing, rating: 0 });
    const item = new Item({ ...createItemDto, listing, comments: [] });
    await this.entityManager.save(item);
    return item;
  }

  async findAll() {
    const items = await this.itemsRepository.find({
      relations: { listing: true, comments: true },
    });
    return items;
  }

  async findOne(id: number) {
    return await this.itemsRepository.findOne({
      where: { id },
      relations: { listing: true, comments: true },
    });
  }

  async update(id: number, { ...updateItemDto }: UpdateItemDto) {
    const item = (await this.itemsRepository.findOneBy({ id }))!;
    item.public = updateItemDto.public;
    const comments = updateItemDto.comments.map((comment) => {
      return new Comments(comment);
    });
    item.comments = comments!;

    return await this.itemsRepository.save(item);
  }

  async remove(id: number) {
    return await this.itemsRepository.delete(id);
  }
}
