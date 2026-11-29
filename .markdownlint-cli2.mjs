// Compact delimiter rows: `| --- |`, `| :-- |`, `| --: |`, `| :-: |`.
const compactTableDelimiter = {
  names: ["compact-table-delimiter"],
  description: "Table delimiter cells use three characters",
  tags: ["table"],
  parser: "micromark",
  function: (params, onError) => {
    const walk = (tokens) => {
      const markers = tokens.filter((t) => t.type === "tableDelimiterMarker").length;
      for (const token of tokens) {
        if (token.type === "tableDelimiterFiller") {
          const wanted = "-".repeat(3 - markers);
          if (token.text !== wanted) {
            onError({
              lineNumber: token.startLine,
              detail: `Expected "${wanted}", found "${token.text}"`,
              range: [token.startColumn, token.text.length],
              fixInfo: {
                editColumn: token.startColumn,
                deleteCount: token.text.length,
                insertText: wanted,
              },
            });
          }
        }
        walk(token.children);
      }
    };
    walk(params.parsers.micromark.tokens);
  },
};

export default {
  globs: ["**/*.md"],
  gitignore: true,
  ignores: [".agents/**", ".claude/skills/**", "**/CHANGELOG.md"],
  config: {
    default: false,
    MD060: { style: "compact" },
    "compact-table-delimiter": true,
  },
  customRules: [compactTableDelimiter],
};
