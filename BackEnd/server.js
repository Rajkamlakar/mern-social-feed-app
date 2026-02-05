require("dotenv").config(); // MUST BE FIRST LINE
// other imports AFTER dotenv
const app = require("./src/app");

const connectDB = require("./src/db/db");
connectDB();

app.listen(3000, () => {
  console.log(`server is running on port http://localhost:3000`);
});
