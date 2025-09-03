import Editor from "@/components/Editor";
import DarkModeToggle from "@/components/DarkModeToggle";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Word Counter & Character Count Tool - Count Words Online",
  description: "Free online word counter and character count tool. Instantly count words, characters, paragraphs, and sentences. Perfect for essays, articles, and professional writing. No registration required.",
  openGraph: {
    title: "Free Word Counter & Character Count Tool - Count Words Online",
    description: "Free online word counter and character count tool. Instantly count words, characters, paragraphs, and sentences. Perfect for essays, articles, and professional writing.",
  },
};

export default function Home() {
  return (
    <>
      <main className="flex min-h-screen flex-col items-center py-8 px-4 md:py-12">
        <div className="w-full max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold">Free Word Counter & Character Count Tool</h1>
            <div className="shrink-0">
              <DarkModeToggle />
            </div>
          </div>
          <div className="mb-6 text-center">
            <p className="text-lg text-muted-foreground mb-4">
              Professional word counter and text analysis tool. Count words, characters, sentences, and paragraphs instantly. 
              Perfect for students, writers, bloggers, and professionals worldwide.
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
              <span className="bg-muted px-2 py-1 rounded">Word Counter</span>
              <span className="bg-muted px-2 py-1 rounded">Character Counter</span>
              <span className="bg-muted px-2 py-1 rounded">Text Analysis</span>
              <span className="bg-muted px-2 py-1 rounded">Writing Tool</span>
              <span className="bg-muted px-2 py-1 rounded">Free Online</span>
            </div>
          </div>
          <Editor />
        </div>
      </main>
      
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Word Counter Tool?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Instant Results</h3>
                <p className="text-muted-foreground">Get real-time word count, character count, and text statistics as you type. No delays, no waiting.</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">Advanced Features</h3>
                <p className="text-muted-foreground">Beyond basic counting: keyword density, reading time, text case conversion, and find & replace tools.</p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">100% Free</h3>
                <p className="text-muted-foreground">No registration required, no hidden fees. Use our professional word counter tool completely free.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
