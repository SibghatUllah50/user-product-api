const { EntitySchema } = require("typeorm");

const User = new EntitySchema({
  name: "User",
  tableName: "users",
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
    products: {
      type: "one-to-many",
      target: "UserProduct",
      inverseSide: "user",
    },
  },
});

module.exports = { User };
