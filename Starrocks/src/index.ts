import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./db.js";

const app = express();

app.use(express.json());

app.listen(3000, () => {
  console.log("App listening.....");
});
async function init() {
  await AppDataSource.initialize();
}
init();
