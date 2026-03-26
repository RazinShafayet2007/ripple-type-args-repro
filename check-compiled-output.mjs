import { readFileSync } from "node:fs";
import { compile } from "ripple/compiler";

const source = readFileSync(
  new URL("./src/App.ripple", import.meta.url),
  "utf8",
);
const result = compile(source, "src/App.ripple", { mode: "client" });

console.log(result.js.code);
