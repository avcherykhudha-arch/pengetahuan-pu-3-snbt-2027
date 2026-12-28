import React from 'react';

interface RichTextProps {
  text: string;
  highlightClassName?: string;
}

/**
 * Safely renders lightweight inline markup (**bold**, *italic*, [[highlight]])
 * using pure React nodes without dangerouslySetInnerHTML.
 */
export function RichText({
  text,
  highlightClassName = 'font-semibold text-cyan-200 underline decoration-cyan-400/50 decoration-1 underline-offset-4',
}: RichTextProps) {
  const tokens = text.split(/(\[\[.*?\]\]|\*\*.*?\*\*|\*.*?\*)/g);

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (token.startsWith('[[') && token.endsWith(']]')) {
          return (
            <strong key={idx} className={highlightClassName}>
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith('**') && token.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-slate-50">
              {token.slice(2, -2)}
            </strong>
          );
        }
        if (token.startsWith('*') && token.endsWith('*')) {
          return (
            <em key={idx} className="italic text-slate-200/95">
              {token.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </>
  );
}
