import * as fs from "fs";
const [file] = fs.readdirSync("/input");
const data = fs.readFileSync("/input/" + file, "utf8");
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out",
  data.replace(/([^\n])([^\n])/gu, "$2$1"));
