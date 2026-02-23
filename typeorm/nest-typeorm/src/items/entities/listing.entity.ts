import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Listing {
  @PrimaryGeneratedColumn()
  id: number;
  
  @Column()
  description: string;

  @Column({ default: 0 })
  rating: number;

  constructor(comments: Partial<Listing>) {
    Object.assign(this, comments);
  }
}
