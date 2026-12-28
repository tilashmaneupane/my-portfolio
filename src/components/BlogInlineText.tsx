import { Fragment, ReactNode } from 'react';

const TOKEN_REGEX = /(\*\*.+?\*\*|\*[^*\s](?:[^*]*[^*\s])?\*|`[^`]+`)/g;

/**
 * Renders lightweight markdown inline spans (**bold**, *italic*, and `code`) safely as React nodes.
 */
export function renderBlogInlineText(text: string): ReactNode[] {
  const parts = text.split(TOKEN_REGEX);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-on-surface">
          {renderBlogInlineText(part.slice(2, -2))}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {renderBlogInlineText(part.slice(1, -1))}
        </em>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="font-label text-label-sm bg-surface-container border border-outline-variant px-1.5 py-0.5 text-primary rounded-sm"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <Fragment key={idx}>{part}</Fragment>;
  });
}
