import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { readingMinutes } from '@/lib/readingTime';
import { postThreadOf } from '@/lib/threads';
import SectionHead from './SectionHead';

/** The list of posts, shared by the home page and the Writing index. */
export function PostList({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const posts = getAllPosts();
  if (posts.length === 0) return <p className="text-secondary">No posts yet.</p>;
  return (
    <div className="list list--closed">
      {posts.map((post) => (
        <article key={post.slug} className="post-row g" data-thread={postThreadOf(post.slug)}>
          <div>
            <Heading className="post-title">
              <Link href={post.href}>{post.title}</Link>
            </Heading>
            <p>{post.description}</p>
          </div>
          <span className="num">{readingMinutes(post.content)} min</span>
        </article>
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
        tight
        note={<>Notes and essays on<br />things I find interesting.</>}
      />
      <PostList />
    </section>
  );
}
