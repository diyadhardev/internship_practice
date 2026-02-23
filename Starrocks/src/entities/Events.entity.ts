import { Column, Entity, PrimaryGeneratedColumn
 } from "typeorm";


@Entity({ name: "Events" })
export class Events {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column()
  userId!: string;

  @Column()
  event_type!: string;

  @Column()
  city!: string;
}
