const app = require("../app"); // Sahi path: Ek level baahar
const { AppDataSource } = require("../data-source"); // Sahi path: Ek level baahar

const PORT = 3000;

AppDataSource.initialize()
  .then(() => {
    console.log("DB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.log("DB Connection Error: ", err));