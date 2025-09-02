export const countWords = (text: string): number => {
  return text.trim().split(/\s+/).filter(Boolean).length;
};

export const countCharacters = (text: string): number => {
  return text.length;
};

export const countCharactersWithoutSpaces = (text: string): number => {
  return text.replace(/\s/g, '').length;
};

export const countSentences = (text: string): number => {
  return text.split(/[.!?]+/).filter(Boolean).length;
};

export const countParagraphs = (text: string): number => {
  return text.split(/\n+/).filter(Boolean).length;
};

export const removeExtraSpaces = (text: string): string => {
  return text.replace(/\s+/g, ' ').trim();
};

export const toUppercase = (text: string): string => {
  return text.toUpperCase();
};

export const toLowercase = (text: string): string => {
  return text.toLowerCase();
};

export const toTitleCase = (text: string): string => {
  return text.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
};

export const toSentenceCase = (text: string): string => {
  return text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
};

export const toToggleCase = (text: string): string => {
  return text
    .split('')
    .map((c, i) => (i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
    .join('');
};

export const toInvertCase = (text: string): string => {
  return text
    .split('')
    .map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
    .join('');
};

export const getKeywordDensity = (text: string, keywordLength: number = 1): { keyword: string; count: number; density: number }[] => {
  const words = text.toLowerCase().match(/\b(\w+)\b/g) || [];
  const totalWords = words.length;
  const keywordMap: { [key: string]: number } = {};

  if (keywordLength === 1) {
    words.forEach(word => {
      keywordMap[word] = (keywordMap[word] || 0) + 1;
    });
  } else {
    for (let i = 0; i <= words.length - keywordLength; i++) {
      const phrase = words.slice(i, i + keywordLength).join(' ');
      keywordMap[phrase] = (keywordMap[phrase] || 0) + 1;
    }
  }

  const sortedKeywords = Object.entries(keywordMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  return sortedKeywords.map(([keyword, count]) => ({
    keyword,
    count,
    density: (count / totalWords) * 100,
  }));
};

export const getReadingTime = (text: string): { minutes: number; seconds: number } => {
  const words = countWords(text);
  const wordsPerMinute = 225;
  const minutes = Math.floor(words / wordsPerMinute);
  const seconds = Math.floor(((words % wordsPerMinute) / wordsPerMinute) * 60);
  return { minutes, seconds };
};

export const getSpeakingTime = (text: string): { minutes: number; seconds: number } => {
  const words = countWords(text);
  const wordsPerMinute = 135;
  const minutes = Math.floor(words / wordsPerMinute);
  const seconds = Math.floor(((words % wordsPerMinute) / wordsPerMinute) * 60);
  return { minutes, seconds };
};

export const getReadingLevel = (text: string): string => {
  const words = countWords(text);
  const sentences = countSentences(text);
  const syllables = (text.match(/[aeiouy]{1,2}/gi) || []).length;

  if (words === 0 || sentences === 0) {
    return 'N/A';
  }

  const readingEase =
    206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);

  if (readingEase >= 90) return 'Grade 5';
  if (readingEase >= 80) return 'Grade 6';
  if (readingEase >= 70) return 'Grade 7';
  if (readingEase >= 60) return 'Grade 8-9';
  if (readingEase >= 50) return 'Grade 10-11';
  if (readingEase >= 30) return 'Grade 12-13';
  return 'College';
};

export const findAndReplace = (text: string, find: string, replace: string): string => {
  if (!find) return text;
  return text.split(find).join(replace);
};

export const getAverageWordLength = (text: string): number => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 0;
  const totalLength = words.reduce((acc, word) => acc + word.length, 0);
  return totalLength / words.length;
};

export const getLongestWord = (text: string): string => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  return words.reduce((longest, current) =>
    current.length > longest.length ? current : longest
  );
};

export const getShortestWord = (text: string): string => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  return words.reduce((shortest, current) =>
    current.length < shortest.length ? current : shortest
  );
};

export const getUniqueWordCount = (text: string): number => {
  const words = text.toLowerCase().match(/\b(\w+)\b/g) || [];
  return new Set(words).size;
};

export const exportAsTxt = (text: string) => {
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'text.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
