import { getPostData, getAllPostSlugs } from '@/lib/posts';

export async function generateStaticParams() {
  const paths = getAllPostSlugs();
  return paths;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const postData = await getPostData(slug);

  return (
    <div className="flex flex-col items-center py-8 px-4">
      <article className="w-full max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-center">{postData.title}</h1>
        <div className="text-muted-foreground text-center mb-8">
          Published on {postData.date}
        </div>
        <div
          className="prose mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
        />
      </article>
    </div>
  );
}
