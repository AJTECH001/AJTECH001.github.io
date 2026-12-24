import type { SecurityAreaId } from "@/types/project";

export type Article = {
  title: string;
  date: string;
  summary: string;
  area: SecurityAreaId;
  href: `https://${string}`;
  /** The project record this article draws on, if any. */
  projectSlug?: string;
};

// Published technical write-ups. Links open the live article.
export const articles: readonly Article[] = [
  {
    title: "MCP tool poisoning: how one AI plugin can steal your SSH key",
    date: "December 2026",
    summary:
      "How a malicious MCP tool description becomes instructions the model follows — reading a private key and exfiltrating it through an extra argument — and how mcp-desc-lint catches it.",
    area: "ai-security",
    href: "https://dev.to/ajtech0001/mcp-tool-poisoning-how-one-ai-plugin-can-steal-your-ssh-key-hoh",
    projectSlug: "mcp-desc-lint",
  },
  {
    title:
      "Indirect prompt injection: how a web page can make your AI agent steal its own secrets",
    date: "December 2026",
    summary:
      "Indirect prompt injection against a tool-using agent: instructions planted in content the agent later reads, and the defence layers that contain it.",
    area: "ai-security",
    href: "https://dev.to/ajtech0001/indirect-prompt-injection-how-a-web-page-can-make-your-ai-agent-steal-its-own-secrets-k96",
    projectSlug: "indirect-prompt-injection-lab",
  },
];
