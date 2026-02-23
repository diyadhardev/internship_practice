import { createConnection } from "typeorm";
import express from "express";
import dotenv from "dotenv";
import { Client } from "./entities/Client";
import { Banker } from "./entities/Banker";
import { Transaction } from "./entities/Transaction";
import { route } from "./routes/client_routes";

dotenv.config();

const app = express();

const main = async () => {
  try {
    await createConnection({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "postgres",
      password: "postgres",
      database: "test",
      entities: [Client, Banker, Transaction],
      synchronize: true,
    });
    console.log("Connected to DB succesfully!!");
    app.use(express.json());
    app.use(route);
    app.listen(8080, () => {
      console.log("App listening at port 8080");
    });
  } catch (error) {
    console.log("Unable to connect to db....", error);
  }
};

main();
  