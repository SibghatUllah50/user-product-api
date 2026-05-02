const { EntitySchema } = require("typeorm");

const Product = new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
  },
  relations: {
    users: {
      type: "one-to-many",
      target: "UserProduct",
      inverseSide: "product",
    },
  },
});

module.exports = { Product };
