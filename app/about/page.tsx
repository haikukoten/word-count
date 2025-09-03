import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About CountWords.org - Professional Word Counter & Text Analysis Tool',
  description: 'Learn about CountWords.org, the professional word counter and text analysis tool trusted by writers, students, and professionals worldwide. Free online character counting with advanced features.',
};

export default function AboutPage() {
  return (
    <div className="container py-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">About CountWords.org</h1>
      
      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-muted-foreground mb-6">
          CountWords.org is a professional-grade word counter and text analysis tool designed for writers, students, 
          content creators, and professionals worldwide who need accurate, real-time text statistics.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
        <p className="mb-4">
          We believe that great writing starts with understanding your content. Our mission is to provide the most 
          comprehensive, accurate, and user-friendly text analysis tools available online, completely free of charge.
        </p>
        
        <h2 className="text-2xl font-semibold mt-8 mb-4">Why Choose CountWords.org?</h2>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Instant Analysis:</strong> Real-time word count, character count, and text statistics as you type</li>
          <li><strong>Advanced Features:</strong> Beyond basic counting - keyword density, reading time, case conversion</li>
          <li><strong>Privacy Focused:</strong> Your text never leaves your browser - complete privacy guaranteed</li>
          <li><strong>Mobile Optimized:</strong> Works perfectly on all devices and screen sizes</li>
          <li><strong>100% Free:</strong> No registration, no hidden fees, no limitations</li>
          <li><strong>Global Accessibility:</strong> Fast loading worldwide with CDN optimization</li>
        </ul>
        
        <div className="bg-muted p-6 rounded-lg mt-8">
          <h3 className="text-lg font-semibold mb-3">Get Started Today</h3>
          <p className="mb-4">
            Ready to improve your writing with professional text analysis? Visit our 
            <Link href="/" className="text-primary hover:underline ml-1">word counter tool</Link> and 
            experience the difference that accurate, real-time text statistics can make for your writing.
          </p>
        </div>
      </div>
    </div>
  );
}
