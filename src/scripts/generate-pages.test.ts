import assert from "node:assert/strict";
import test from "node:test";

import type { CatalogArtifact, CatalogRepository } from "./generate-catalog.js";
import { buildMarkdownPages, displayName, repositoryAnchor } from "./generate-pages.js";

const repository = {
  id: "github:example/tool",
  identity: { aliases: [], name: "tool", owner: "example", url: "https://github.com/example/tool" },
  project: { best_for: ["Developers"], kind: "cli", name: "Tool", summary: "A useful command-line tool." },
  classification: { primary_category: "developer-tooling", technologies: ["typescript"], topics: ["codebase-search", "testing"], use_cases: [], ecosystems: [] },
  key_features: ["Fast", "Small", "Portable"],
  usage: { installation: ["npm"], interfaces: ["CLI"], setup: "low" },
  technology: { languages: ["TypeScript"], notable_components: ["Node.js"] },
  license: { name: "MIT License", notes: null, spdx: "MIT" },
  status: { archived: false, latest_release: null, latest_release_at: null, lifecycle: "active" },
  github: {
    archived: false, created_at: null, default_branch: "main", description: null, disabled: false,
    fetched_at: "2026-07-20T00:00:00Z", fork: false, forks: 1, homepage: null,
    latest_release: null, license_spdx: "MIT", open_issues: 0, primary_language: "TypeScript",
    pushed_at: null, stars: 10, topics: [], updated_at: null,
  },
  research: { bundle_collected_at: "2026-07-19T00:00:00Z", confidence: "high", researched_at: "2026-07-20T00:00:00Z", source_commit: "a".repeat(40), state: "complete" },
  strengths: ["Focused"], caveats: ["Requires Node.js"], sources: ["https://example.com"],
} satisfies CatalogRepository;

const catalog: CatalogArtifact = {
  schema_version: 2,
  source_versions: { dossier: 3, inventory: 1, taxonomy: 3 },
  counts: { repositories: 1, research_states: { complete: 1 }, confidence: { high: 1 } },
  repositories: [repository],
};

test("displayName preserves common technical acronyms", () => {
  assert.equal(displayName("ai-assistants"), "AI Assistants");
  assert.equal(displayName("llm-observability"), "LLM Observability");
});

test("repositoryAnchor is stable and unique to the GitHub identity", () => {
  assert.equal(repositoryAnchor(repository), "repo-example--tool");
});

test("buildMarkdownPages creates the root, category, and used topic pages", () => {
  const pages = buildMarkdownPages(catalog, {
    primary_categories: ["developer-tooling", "other"],
    topics: ["codebase-search", "testing", "unused"],
  });
  assert.deepEqual(pages.map((page) => page.path), [
    "README.md",
    "categories/developer-tooling.md",
    "topics/codebase-search.md",
    "topics/testing.md",
  ]);
  assert.match(pages[0].content, /Repositories by primary category/);
  assert.doesNotMatch(pages[0].content, /Browse by topic/);
  assert.match(pages[0].content, /topics\/codebase-search\.md#repo-example--tool/);
  assert.match(pages[1].content, /\*\*Key features\*\*/);
  assert.match(pages[2].content, /Primary categories represented/);
  assert.match(pages[2].content, /<a id="repo-example--tool"><\/a>/);
});
