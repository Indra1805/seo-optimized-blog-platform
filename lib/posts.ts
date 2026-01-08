export type BlogPost = {
  id: number;
  title: string;
  body: string;
};

const POSTS_PER_PAGE = 10;

/* --------------------------------
   Fetch paginated posts (SSG-safe)
--------------------------------- */
export async function getPaginatedPosts(page: number) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_limit=${POSTS_PER_PAGE}&_page=${page}`,
    {
      cache: "force-cache",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json() as Promise<BlogPost[]>;
}

/* --------------------------------
   Total pages (JSONPlaceholder = 100 posts)
--------------------------------- */
export function getTotalPages() {
  return Math.ceil(100 / POSTS_PER_PAGE);
}


export async function getAllPostIds(): Promise<string[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    { cache: "force-cache" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch post IDs");
  }

  const posts: { id: number }[] = await res.json();
  return posts.map((post) => post.id.toString());
}


export async function getPostById(
  id: string
): Promise<BlogPost | null> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { cache: "force-cache" }
  );

  if (!res.ok) return null;

  return res.json();
}
