#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

// Define folder structure
const folders = [
  "src/components",
  "src/pages",
  "src/lib",
  "src/schemas",
  "src/styles",
  "public"
];

// Define placeholder files
const files = [
  "src/main.tsx",
  "src/App.tsx",
  "src/styles/index.css",
  "public/favicon.ico",
  "src/components/FormInput.tsx",
  "src/pages/Home.tsx",
  "src/lib/supabase.ts",
  "src/schemas/userSchema.ts"
];

// Function to create folders
folders.forEach(folder => {
  const folderPath = path.join(__dirname, folder);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log(`Created folder: ${folder}`);
  }
});

// Function to create placeholder files if not exist
files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "// placeholder\n");
    console.log(`Created file: ${file}`);
  }
});

console.log("Project folder structure created successfully!");
