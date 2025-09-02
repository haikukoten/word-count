"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface KeywordDensityProps {
  keywords: {
    keyword: string;
    count: number;
    density: number;
  }[];
}

export default function KeywordDensity({ keywords }: KeywordDensityProps) {
  return (
    <Card>
      <CardHeader className="text-center sm:text-left">
        <CardTitle>Top Keywords</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {keywords.length > 0 ? (
            keywords.map(({ keyword, count, density }) => (
              <li key={keyword} className="flex justify-between">
                <span className="font-medium">{keyword}</span>
                <span className="text-muted-foreground">
                  {count} ({density.toFixed(2)}%)
                </span>
              </li>
            ))
          ) : (
            <li className="text-center text-muted-foreground">No keywords found</li>
          )}
        </ul>
      </CardContent>
    </Card>
  );
}
