import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { readingMinutes } from '@/lib/readingTime';
import SectionHead from './SectionHead';

/** The list of posts, shared by the home page and the Writing index. */
export function PostList({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const posts = getAllPosts();
  if (posts.length === 0) return <p className="text-secondary">No posts yet.</p>;
  return (
    <div className="post-list">
      {posts.map((post) => (
        <Link key={post.slug} href={post.href} className="post-row">
          <article>
            <Heading className="post-title">{post.title}</Heading>
            <p>{post.description}</p>
          </article>
          <span className="num">{readingMinutes(post.content)} min</span>
        </Link>
      ))}
    </div>
  );
}

export default function BlogSection() {
  return (
    <section id="blog" className="section wrap" aria-labelledby="writing-title">
      <SectionHead
        eyebrow="Notes & essays"
        title="Writing"
        titleId="writing-title"
        note={<>Notes and essays on<br />things I find interesting.</>}
      />
      <PostList />
    </section>
  );
}
