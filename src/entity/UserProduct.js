const { EntitySchema } = require("typeorm");

const UserProduct = new EntitySchema({
  name: "UserProduct",
  tableName: "user_product",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    quantity: {
      type: "int",
    },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: true,
      onDelete: "CASCADE",
    },
    product: {
      type: "many-to-one",
      target: "Product",
      joinColumn: true,
      onDelete: "CASCADE",
    },
  },
});

module.exports = { UserProduct };
