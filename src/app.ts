import fs from "node:fs";

const file: number = JSON.parse(fs.readFileSync("../data.json", "utf-8"));

const str: string = "Hello World!";
const num: number = 9;
const boo: boolean = true;
const strnum: string | number = ;

num.forEach((n) => {
  console.log(n + "Hello World!");
});
console.log(file);
//# sourceMappingURL=app.js.map
