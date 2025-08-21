import fs from 'fs';
import path from 'path';

const postsDirectory = path.join(process.cwd(), 'src/posts');

export type PostData = {
  id: string;
  title: string;
  date: string;
  snippet: string;
  content: string;
};

export function getSortedPostsData() {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, '').toLowerCase();
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    
    const { frontmatter } = parseFrontmatter(fileContents);

    return {
      id,
      ...(frontmatter as { date: string; title: string; snippet: string }),
    };
  });

  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getAllPostIds() {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => {
    return {
      params: {
        id: fileName.replace(/\.md$/, '').toLowerCase(),
      },
    };
  });
}

export function getPostData(id: string): PostData {
  const fileNames = fs.readdirSync(postsDirectory);
  const fileName = fileNames.find((name) => name.replace(/\.md$/, '').toLowerCase() === id);

  if (!fileName) {
    // This is a fallback for development, should not happen if generateStaticParams is correct.
    // In a real-world scenario, you'd handle this more gracefully.
    throw new Error(`Post with id "${id}" not found.`);
  }

  const fullPath = path.join(postsDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const { frontmatter, content } = parseFrontmatter(fileContents);

  return {
    id: id.toLowerCase(),
    content,
    ...(frontmatter as { date: string; title: string; snippet: string }),
  };
}

function parseFrontmatter(fileContents: string) {
  const frontmatterRegex = /^---\s*([\s\S]*?)\s*---/;
  const match = frontmatterRegex.exec(fileContents);
  
  const frontmatter: { [key: string]: any } = {};
  let content = fileContents;

  if (match) {
    const frontmatterBlock = match[1];
    content = fileContents.replace(match[0], '').trim();
    
    frontmatterBlock.split('\n').forEach((line) => {
      const [key, ...valueParts] = line.split(':');
      if (key && valueParts.length > 0) {
        const value = valueParts.join(':').trim().replace(/^['"]|['"]$/g, '');
        frontmatter[key.trim()] = value;
      }
    });
  }

  return { frontmatter, content };
}
