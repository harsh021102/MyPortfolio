/** Simple styled <pre> block for displaying code inside blog/case-study content. */
const CodeSnippet = ({ code, language = 'javascript' }) => (
  <pre className="overflow-x-auto rounded-xl border border-border/60 bg-card p-4 font-mono text-sm text-text-secondary">
    <code className={`language-${language}`}>{code}</code>
  </pre>
);

export default CodeSnippet;
