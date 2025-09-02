"use client";

import React, { useState, useEffect, useRef } from 'react';
import useUndo from 'use-undo';
import {
  countWords,
  countCharacters,
  countCharactersWithoutSpaces,
  countSentences,
  countParagraphs,
  removeExtraSpaces,
  toUppercase,
  toLowercase,
  toTitleCase,
  toSentenceCase,
  toToggleCase,
  toInvertCase,
  getKeywordDensity,
  getReadingTime,
  getSpeakingTime,
  getReadingLevel,
  getAverageWordLength,
  getLongestWord,
  getShortestWord,
  getUniqueWordCount,
  exportAsTxt,
} from '@/utils/textUtils';
import { Button } from '@/components/ui/button';
import KeywordDensity from './KeywordDensity';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import FindAndReplace from './FindAndReplace';

export default function Editor() {
  const [
    textState,
    {
      set: setText,
      undo: undoText,
      redo: redoText,
      canUndo,
      canRedo,
    },
  ] = useUndo('');
  const { present: text } = textState;
  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersWithoutSpaces: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: { minutes: 0, seconds: 0 },
    speakingTime: { minutes: 0, seconds: 0 },
    readingLevel: 'N/A',
    averageWordLength: 0,
    longestWord: '',
    shortestWord: '',
    uniqueWordCount: 0,
  });
  const [keywordLength, setKeywordLength] = useState(1);
  const [keywords, setKeywords] = useState<{ keyword: string; count: number; density: number }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedText = localStorage.getItem('text');
    if (savedText) {
      setText(savedText);
    }
  }, [setText]);

  useEffect(() => {
    localStorage.setItem('text', text);
    setStats({
      words: countWords(text),
      characters: countCharacters(text),
      charactersWithoutSpaces: countCharactersWithoutSpaces(text),
      sentences: countSentences(text),
      paragraphs: countParagraphs(text),
      readingTime: getReadingTime(text),
      speakingTime: getSpeakingTime(text),
      readingLevel: getReadingLevel(text),
      averageWordLength: getAverageWordLength(text),
      longestWord: getLongestWord(text),
      shortestWord: getShortestWord(text),
      uniqueWordCount: getUniqueWordCount(text),
    });
    setKeywords(getKeywordDensity(text, keywordLength));
  }, [text, keywordLength]);

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(event.target.value);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setText(e.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-wrap justify-center sm:justify-start gap-2">
        <Button onClick={() => setText(toUppercase(text))}>Uppercase</Button>
        <Button onClick={() => setText(toLowercase(text))}>Lowercase</Button>
        <Button onClick={() => setText(toTitleCase(text))}>Title Case</Button>
        <Button onClick={() => setText(toSentenceCase(text))}>Sentence Case</Button>
        <Button onClick={() => setText(toToggleCase(text))}>Toggle Case</Button>
        <Button onClick={() => setText(toInvertCase(text))}>Invert Case</Button>
        <Button onClick={() => setText(removeExtraSpaces(text))}>Remove Extra Spaces</Button>
        <FindAndReplace text={text} setText={setText} />
        <Button onClick={handleCopy}>Copy to Clipboard</Button>
        <Button onClick={undoText} disabled={!canUndo}>Undo</Button>
        <Button onClick={redoText} disabled={!canRedo}>Redo</Button>
        <Button onClick={() => fileInputRef.current?.click()}>Import TXT</Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
          accept=".txt"
        />
        <Button onClick={() => exportAsTxt(text)}>Export TXT</Button>
      </div>
      <textarea
        className="w-full h-96 p-4 border rounded-md"
        value={text}
        onChange={handleTextChange}
        placeholder="Start typing here..."
      />
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="mx-auto w-full">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-center sm:text-left">Dashboard</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Words</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.words}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Characters</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.characters}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Characters (no spaces)</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.charactersWithoutSpaces}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Sentences</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.sentences}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Paragraphs</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.paragraphs}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Reading Time</h3>
              <p className="text-lg sm:text-xl font-bold">
                {stats.readingTime.minutes}m {stats.readingTime.seconds}s
              </p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Speaking Time</h3>
              <p className="text-lg sm:text-xl font-bold">
                {stats.speakingTime.minutes}m {stats.speakingTime.seconds}s
              </p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Reading Level</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.readingLevel}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Avg. Word Length</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.averageWordLength.toFixed(2)}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Longest Word</h3>
              <p className="text-lg sm:text-xl font-bold truncate">{stats.longestWord}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Shortest Word</h3>
              <p className="text-lg sm:text-xl font-bold truncate">{stats.shortestWord}</p>
            </div>
            <div className="p-3 border rounded-md text-center">
              <h3 className="text-sm sm:text-base font-medium">Unique Words</h3>
              <p className="text-lg sm:text-xl font-bold">{stats.uniqueWordCount}</p>
            </div>
          </div>
        </div>
        <div className="mx-auto w-full">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-center sm:text-left">Keyword Analysis</h2>
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
            <Label htmlFor="keyword-length" className="whitespace-nowrap">Keyword Length: {keywordLength}</Label>
            <Slider
              id="keyword-length"
              min={1}
              max={3}
              step={1}
              value={[keywordLength]}
              onValueChange={(value) => setKeywordLength(value[0])}
              className="w-full max-w-xs"
            />
          </div>
          <KeywordDensity keywords={keywords} />
        </div>
      </div>
      <div className="mt-8 text-sm text-muted-foreground text-center sm:text-left">
        <h3 className="text-lg font-semibold">Tips</h3>
        <ul className="list-disc list-inside mt-2">
          <li>Bookmark this page for easy access.</li>
          <li>Use the toolbar to quickly format your text.</li>
        </ul>
        <h3 className="text-lg font-semibold mt-4">Disclaimer</h3>
        <p className="mt-2">
          The accuracy of the statistics is not guaranteed. Please use this tool as a reference.
        </p>
      </div>
    </div>
  );
}
