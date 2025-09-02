"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { findAndReplace } from '@/utils/textUtils';

interface FindAndReplaceProps {
  text: string;
  setText: (text: string) => void;
}

export default function FindAndReplace({ text, setText }: FindAndReplaceProps) {
  const [find, setFind] = useState('');
  const [replace, setReplace] = useState('');

  const handleReplace = () => {
    setText(findAndReplace(text, find, replace));
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Find and Replace</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Find and Replace</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="find" className="text-right">
              Find
            </Label>
            <Input
              id="find"
              value={find}
              onChange={(e) => setFind(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="replace" className="text-right">
              Replace
            </Label>
            <Input
              id="replace"
              value={replace}
              onChange={(e) => setReplace(e.target.value)}
              className="col-span-3"
            />
          </div>
        </div>
        <Button onClick={handleReplace}>Replace All</Button>
      </DialogContent>
    </Dialog>
  );
}
