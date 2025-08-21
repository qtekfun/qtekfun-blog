import fs from 'fs';
import path from 'path';

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w-]+/g, '') // Remove all non-word chars
    .replace(/--+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
}

function getFormattedDate() {
  const date = new Date();
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const title = process.argv[2];

if (!title) {
  console.error('❌ Please provide a title for the blog post.');
  console.log('Usage: npm run new-post "Your Post Title"');
  process.exit(1);
}

const slug = slugify(title);
const date = getFormattedDate();
const filename = `${date}-${slug}.md`;
const filepath = path.join(process.cwd(), 'src/posts', filename);

const frontmatter = `---
title: "${title}"
date: "${date}"
snippet: "A short and catchy description of your new post."
---

Write your amazing blog post content here. You can use Markdown!
`;

try {
  fs.writeFileSync(filepath, frontmatter);
  console.log(`✅ Successfully created new post at: src/posts/${filename}`);
} catch (error) {
  console.error('❌ Error creating new post:', error);
  process.exit(1);
}
