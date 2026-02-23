import { PartialType } from '@nestjs/mapped-types';
import { CreateItemDto } from './create-item.dto';
import { CreateCommentsDto } from './create-comments.dto';

export class UpdateItemDto {
  public: boolean;

  comments: CreateCommentsDto[];
}
