import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Listing } from './listing.entity';

import { Comments } from './comments.entity';

@Entity()
export class Item {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ default: true })
  public: boolean;

  @OneToOne(() => Listing, { cascade: true })
  @JoinColumn()
  listing: Listing;

  @OneToMany(() => Comments, (comment) => comment.item, { cascade: true })
  comments: Comments[];
  constructor(item: Partial<Item>) {
    Object.assign(this, item);
  }
}
