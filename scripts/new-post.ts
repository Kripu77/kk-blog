import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import { slug as slugify } from "github-slugger";

const title = process.argv.slice(2).join(" ").trim();

if (!title) {
  console.error('Usage: npm run new "Post title"');
  process.exit(1);
}

const slug = slugify(title);
const directory = join("src", "content", "posts", slug);
const file = join(directory, "index.mdx");
const today = new Date().toLocaleDateString("en-CA");

const exists = await access(directory).then(
  () => true,
  () => false,
);

if (exists) {
  console.error(`A post already exists at ${directory}`);
  process.exit(1);
}

const template = `---
title: ${JSON.stringify(title)}
summary: ""
publishedAt: ${today}
draft: true
tags: []
takeaways: []
---

Start writing here.
`;

await mkdir(directory, { recursive: true });
await writeFile(file, template);
console.log(`Created ${file}`);
