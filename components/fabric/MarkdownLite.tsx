"use client";

function renderLine(line: string, key: number) {
  const t = line.trim();
  if (t.startsWith("### ")) {
    return (
      <h4 key={key} className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        {t.replace(/^###\s+/, "")}
      </h4>
    );
  }
  if (t.startsWith("- ") || t.startsWith("* ")) {
    return (
      <li key={key} className="ml-4 list-disc text-sm text-zinc-700 dark:text-zinc-300">
        {t.slice(2)}
      </li>
    );
  }
  if (t.match(/^\d+\.\s/)) {
    return (
      <li key={key} className="ml-4 list-decimal text-sm text-zinc-700 dark:text-zinc-300">
        {t.replace(/^\d+\.\s/, "")}
      </li>
    );
  }
  if (!t) return <br key={key} />;
  return (
    <p key={key} className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
      {line}
    </p>
  );
}

export function MarkdownLite({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-1">{lines.map((line, i) => renderLine(line, i))}</div>
  );
}
