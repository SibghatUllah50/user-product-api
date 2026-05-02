require("reflect-metadata");
const { DataSource } = require("typeorm");

const { User } = require("./src/entity/User");
const { Product } = require("./src/entity/Product");
const { UserProduct } = require("./src/entity/UserProduct");

const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "12345678",
  database: "testdb",
  synchronize: true,
  logging: false,
  entities: [User, Product, UserProduct],
});
module.exports = { AppDataSource };