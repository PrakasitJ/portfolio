import { memo } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-supernova-gold underline underline-offset-4">
      {children}
    </a>
  ),
  h1: ({ children }) => <h3 className="text-xl font-semibold">{children}</h3>,
  h2: ({ children }) => <h3 className="text-lg font-semibold">{children}</h3>,
  h3: ({ children }) => <h4 className="font-semibold">{children}</h4>,
  ul: ({ children }) => <ul className="list-disc space-y-1 pl-6 marker:text-supernova-gold">{children}</ul>,
  ol: ({ children, start }) => (
    <ol start={start} className="list-decimal space-y-1 pl-6 marker:text-supernova-gold">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-supernova-gold/50 pl-4 text-star-dust-white/75">{children}</blockquote>
  ),
  code: ({ children }) => <code className="bg-white/10 px-1 py-0.5 font-mono text-[0.9em]">{children}</code>,
  pre: ({ children }) => (
    <pre className="overflow-x-auto border border-white/15 bg-black p-4 text-sm [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm wrap-normal">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-supernova-gold/50 px-3 py-2 font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-b border-white/10 px-3 py-2 align-top">{children}</td>,
};

const plugins = [remarkGfm];
// Model output must not make a visitor's browser load third-party images.
const disallowed = ["img"];

export const Markdown = memo(function Markdown({ text }: { text: string }) {
  return (
    <div className="space-y-4 wrap-anywhere">
      <ReactMarkdown remarkPlugins={plugins} disallowedElements={disallowed} components={components}>
        {text}
      </ReactMarkdown>
    </div>
  );
});
