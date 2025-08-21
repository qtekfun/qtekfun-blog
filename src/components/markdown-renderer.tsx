import React from 'react';
import CodeBlock from './code-block';

type Props = {
  content: string;
};

const MarkdownRenderer = ({ content }: Props) => {
  const codeBlockRegex = /```(\w*)\n([\s\S]*?)```/g;
  const parts = content.split(codeBlockRegex);

  return (
    <div className="space-y-6 font-body">
      {parts.map((part, index) => {
        if (index % 3 === 2) {
          // This is the code content
          const language = parts[index - 1] || 'text';
          return <CodeBlock key={index} code={part.trim()} language={language} />;
        } else if (index % 3 === 0) {
          // This is the regular text content
          return part.split('\n\n').map((paragraph, pIndex) => (
              paragraph.trim() && <p key={`${index}-${pIndex}`}>{paragraph}</p>
            ));
        }
        return null;
      })}
    </div>
  );
};

export default MarkdownRenderer;
