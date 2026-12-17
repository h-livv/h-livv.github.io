import Link from 'next/link';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import markedKatex from 'marked-katex-extension';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getAllPostSlugs, getPostBySlug } from '@/lib/blog';
import { PostList } from '@/components/BlogSection';
import { pageMetadata } from '@/lib/metadata';

marked.use(markedKatex({ throwOnError: false }));


interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateStaticParams() {
  return [
    { slug: [] },
    ...getAllPostSlugs().map((slug) => ({
      slug: slug.split('/'),
    })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolved = await params;
  const slug = (resolved.slug ?? []).join('/');

  if (!slug) {
    return pageMetadata({
      title: 'Writing',
      description: 'Essays and notes on mathematics, computational physics, scientific computing, and machine learning.',
      path: '/blog',
    });
  }

  const post = getPostBySlug(slug);
  if (!post) return { title: 'Not Found' };

  const title = slug === 'tempest' ? 'Tempest Retrospective' : post.title;
  return pageMetadata({ title, description: post.description, path: `/blog/${slug}` });
}

function rewriteImagePaths(html: string): string {
  return html
    .replace(/src="(?:\.\.\/)+public(\/[^"]+)"/g, 'src="$1"')
    .replace(/src="(?:\.\.\/)+images(\/[^"]+)"/g, 'src="/images$1"');
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolved = await params;
  const slug = (resolved.slug ?? []).join('/');

  if (!slug) {
    return (
      <>
        <Navbar />
        <main className="flex-1 wrap">
          <header className="page-head">
            <h1 className="page-title">
              Writing
            </h1>
            <p className="page-lede span-8">
              Essays and notes on scientific computing, physical simulations, and mathematical abstractions.
            </p>
          </header>
          <div className="page-list">
            <PostList headingLevel={2} />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  let htmlContent = await marked.parse(post.content);
  htmlContent = rewriteImagePaths(htmlContent);

  return (
    <>
      <Navbar />
      <main className="flex-1 wrap">
        <article className="post">
          <Link href="/blog" className="post-back">
            ← Writing
          </Link>
          <div
            className="prose span-8"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}
