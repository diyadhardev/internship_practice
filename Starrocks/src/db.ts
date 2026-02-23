import { DataSource } from "typeorm";
import { Events } from "./entities/Events.entity.js";

export const AppDataSource = new DataSource({
  type: "mysql",
  port: 9030,
  host: "localhost",
  database: "analytics",
  username: "root",
  password: "",
  synchronize: true,
  entities: [Events],
});
