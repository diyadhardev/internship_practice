import { CreateCommentsDto } from './create-comments.dto';
import { CreateListingDto } from './create-listing.dto';

export class CreateItemDto {
  name: string;

  public: boolean;

  listing: CreateListingDto;

  comments:CreateCommentsDto[];
}
