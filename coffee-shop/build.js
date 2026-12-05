const fs = require("fs");
const path = require("path");

const folders = [
  "app",
  "model",
  "pages",
  "components",
  "data",
  "images",
  "css"
];

const output = path.join(__dirname, "dist");

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

fs.copyFileSync(
  path.join(__dirname, "index.html"),
  path.join(output, "index.html")
);

folders.forEach((folder) => {
  fs.cpSync(
    path.join(__dirname, folder),
    path.join(output, folder),
    { recursive: true }
  );
});

console.log("Production build created successfully!");