import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity()
export class Person extends BaseEntity {
  @Column({ type: String })
  first_name: string;

  @Column({ type: String })
  last_name: string;

  @Column({ type: Number })
  age: number;

  @PrimaryGeneratedColumn({})
  id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
