# Word Counter

This is a lightweight, fast-loading web application similar to wordcounter.net, which serves as an online text editor and analysis tool. The site focuses on simplicity, performance, and user-friendliness, avoiding heavy dependencies or bloated code to ensure quick load times even on low-bandwidth connections.

## Features

- **Word and Character Count**: Automatically count and display the number of words, characters (with and without spaces), sentences, and paragraphs in real-time.
- **Text Manipulation**: A suite of tools to remove spaces, convert text to uppercase, lowercase, title case, sentence case, toggle case, and invert case.
- **Keyword Density**: Analyze and display the top 10 keywords with their frequency and density percentage.
- **Reading and Speaking Time**: Estimate average reading and speaking time.
- **Reading Level Indicator**: Use a simple formula (Flesch-Kincaid) to estimate the education level needed to understand the text.
- **Find and Replace**: A tool to search for words/phrases and replace them.
- **Text Statistics**: Show average word length, longest/shortest word, and unique word count.
- **Copy to Clipboard**: Button to copy the edited text easily.
- **Undo/Redo**: Basic undo/redo functionality.
- **Import/Export**: Allow pasting from clipboard, uploading plain text files, and exporting as TXT.
- **Dark Mode Toggle**: A simple switch for user preference.
- **Blog**: A simple, file-based blog. Posts are written in Markdown and stored in the `_posts` directory.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

The application can be easily deployed on [Vercel](https://vercel.com/), the platform from the creators of Next.js.
