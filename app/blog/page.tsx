import { getSortedPostsData } from '@/lib/posts';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function BlogPage() {
  const posts = getSortedPostsData();

  return (
    <div className="flex flex-col items-center py-8 px-4">
      <div className="w-full max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">Blog</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {posts.map(({ slug, date, title, excerpt }) => (
          <Card key={slug} className="flex flex-col">
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{excerpt}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <small className="text-sm text-muted-foreground">
                Published on {date}
              </small>
              <Link href={`/blog/${slug}`} passHref>
                <Button variant="link">Read More →</Button>
              </Link>
            </CardFooter>
          </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
