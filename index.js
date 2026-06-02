const app = require("./App");
const connection = require("./src/configs/Database");

(async () => {
  await connection();
  app.listen(8888, () => {
    console.log("Server running on port 8888");
  });
})();
