const cors = require("cors");
const express = require("express");

export const app = express();

app.use(cors());
app.use(express.json());

app.listen(3003, () => {
  console.log(3003);
});
