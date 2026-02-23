import { Person } from "../utils/Person";
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  OneToMany,
  PrimaryColumn,
  UpdateDateColumn,
} from "typeorm";
import { Banker } from "./Banker";
import { Transaction } from "./Transaction";

@Entity("client")
export class Client extends Person {
  @Column({
    type: "simple-json",
    nullable: true,
  })
  additional_info: {
    age: number;
    hair_color: string;
  };

  @Column({ type: Boolean, default: true, name: "is_active" })
  active: boolean;

  @ManyToMany((type) => Banker)
  bankers: Banker[];

  @OneToMany(() => Transaction, (transaction) => transaction.client)
  transactions: Transaction[];
}
