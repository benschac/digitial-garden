import type { InspectorConfigInput } from "agent-typography-inspector/core";

export const typographyInspectorConfig = {
  boxes: "[data-prose-exclude], [data-mdx-table]",
  column:
    ".ui-article-prose > p, .ui-article-prose > h2, .ui-article-prose > figure",
  exclude: "[data-prose-exclude], pre, table, figure, aside",
  exportClassPrefix: "article",
  headings: "h1, h2, h3, h4",
  rhythm: {
    blocks:
      ":scope > header > h1, :scope > header > p, :scope > .ui-article-prose > *",
    bodyLeadingTokens: ["--blog-leading-body", "--blog-leading-deck"],
    bodyText: ".ui-article-prose > p",
    headingLeadingTokens: ["--blog-leading-heading"],
    marginOwners: ":scope > .ui-article-prose",
    nested:
      "ul, ol, dl, blockquote, aside, figure, thead, tbody, [data-prose-exclude]",
    publishedPreset: "golden",
    title: "h1",
  },
  roles: {
    "blog-article-title": ".ui-article-typography > article > header h1",
    "blog-body": ".ui-article-prose > p",
    "blog-captions":
      ".ui-article-prose figcaption:not(:where([data-prose-exclude], [data-prose-exclude] *))",
    "compact-metadata": ".ui-article-typography > article > header p:has(time)",
  },
  root: ".ui-article-typography > article",
  text: "h1, h2, h3, h4, p",
  tokenRoot: ".ui-article-typography",
  trimReset: { "--blog-heading-trim": "none" },
} satisfies InspectorConfigInput;
