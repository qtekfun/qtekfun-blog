"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Props = {
  code: string;
  language: string;
};

const CodeBlock = ({ code, language }: Props) => {
  const [hasCopied, setHasCopied] = useState(false);
  const { toast } = useToast();

  const onCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setHasCopied(true);
      toast({
        title: 'Copied to clipboard!',
        description: 'The code snippet has been copied successfully.',
      });
      setTimeout(() => setHasCopied(false), 2000);
    });
  };

  return (
    <div className="relative group my-4">
      <div className="absolute top-2 right-2">
        <Button
          onClick={onCopy}
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          {hasCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span className="sr-only">Copy code</span>
        </Button>
      </div>
      <pre className="p-4 bg-secondary rounded-md overflow-x-auto">
        <code className="font-code text-sm">{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
