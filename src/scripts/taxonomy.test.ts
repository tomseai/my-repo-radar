import assert from "node:assert/strict";
import { readFile, readdir, mkdir, mkdtemp, writeFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { parse, stringify } from "yaml";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (p: string) => readFile(join(root, p), "utf8");
const taxonomyText = await read("data/taxonomy.yaml");
const taxonomy = parse(taxonomyText);
const require = createRequire(import.meta.url);
const Ajv = require("ajv/dist/2020").default;

test("taxonomy v3 validates and separates format from broad and narrow topics", async () => {
  const validate = new Ajv({ strict: true }).compile(JSON.parse(await read("schema/taxonomy.schema.json")));
  assert.equal(validate(taxonomy), true);
  assert.equal(validate({ ...taxonomy, version: 1 }), false);
  assert.equal(taxonomy.primary_categories.length, 19);
  assert.ok(taxonomy.topics.includes("learning"));
  for (const topic of ["ai-agents", "mcp", "forms"]) {
    assert.ok(taxonomy.topics.includes(topic));
  }
  for (const topic of ["cli", "courses", "libraries", "web-ui"]) assert.ok(!taxonomy.topics.includes(topic));
  assert.ok(taxonomy.interfaces.includes("api"));
  assert.ok(taxonomy.kinds.includes("language"));
  assert.ok(taxonomy.ecosystems.includes("claude-code"));
});

test("inventory and dossier categories stay aligned with the canonical taxonomy", async () => {
  for (const file of (await readdir(join(root, "data/dossiers"))).filter(f => f.endsWith(".yaml"))) {
    const d = parse(await read("data/dossiers/" + file));
    const i = parse(await read("data/repositories/" + file));
    assert.equal(i.analysis.classification.primary_category, d.classification.primary_category, file);
    assert.ok(d.classification.primary_category === null ||
      taxonomy.primary_categories.includes(d.classification.primary_category), file);
    assert.equal(i.analysis.classification.topics.includes("learning"),
      d.classification.topics.includes("learning"), file);
  }
});

test("purpose categories distinguish tutors, languages, automation and workflows", async () => {
  for (const [file, category] of [
    ["hkuds--deeptutor.yaml", "learning-and-reference"],
    ["boundaryml--baml.yaml", "developer-tooling"],
    ["cloakhq--cloakbrowser.yaml", "automation-and-tools"],
    ["humanlayer--skills.yaml", "agent-workflows"],
    ["ucbepic--docetl.yaml", "data-and-processing"],
  ]) {
    const d = parse(await read("data/dossiers/" + file));
    assert.equal(d.classification.primary_category, category);
  }
  const tutor = parse(await read("data/dossiers/hkuds--deeptutor.yaml"));
  assert.equal(tutor.classification.topics[0], "learning");
  const archive = parse(await read("data/dossiers/asgeirtj--system_prompts_leaks.yaml"));
  assert.equal(archive.classification.topics.includes("learning"), false);
});

test("all dossiers use controlled independent axes with representative distinctions", async () => {
  for (const file of (await readdir(join(root, "data/dossiers"))).filter(f => f.endsWith(".yaml"))) {
    const d = parse(await read("data/dossiers/" + file));
    assert.equal(d.schema_version, 3, file);
    assert.ok(taxonomy.kinds.includes(d.project.kind), file);
    for (const value of d.usage.interfaces) assert.ok(taxonomy.interfaces.includes(value), `${file}: ${value}`);
    for (const value of d.classification.ecosystems) assert.ok(taxonomy.ecosystems.includes(value), `${file}: ${value}`);
  }
  const dossier = async (slug: string) => parse(await read(`data/dossiers/${slug}.yaml`));
  assert.equal((await dossier("boundaryml--baml")).project.kind, "language");
  assert.equal((await dossier("bendlang--bend")).project.kind, "language");
  assert.equal((await dossier("github--spec-kit")).project.kind, "application");
  assert.equal((await dossier("github--awesome-copilot")).project.kind, "skill-or-plugin");
  assert.equal((await dossier("berriai--litellm")).project.kind, "service");
  assert.equal((await dossier("langfuse--langfuse")).project.kind, "application");
  assert.deepEqual((await dossier("sindresorhus--awesome")).usage.interfaces, []);
  assert.deepEqual((await dossier("pmndrs--zustand")).usage.interfaces, ["sdk"]);
  assert.ok((await dossier("berriai--litellm")).usage.interfaces.includes("api"));
  assert.ok((await dossier("hesreallyhim--awesome-claude-code")).classification.ecosystems.includes("claude-code"));
  assert.ok((await dossier("openai--codex-plugin-cc")).classification.ecosystems.includes("codex"));
  // An MCP server is not automatically a native integration for every client.
  assert.deepEqual((await dossier("microsoft--playwright-mcp")).classification.ecosystems, []);
});

test("dossier validator rejects category drift and unknown vocabulary without a local cache", async (t) => {
  const temporary = await mkdtemp(join(tmpdir(), "radar-taxonomy-"));
  t.after(() => rm(temporary, { recursive: true, force: true }));
  for (const directory of ["schema", "data/dossiers", "data/repositories"]) {
    await mkdir(join(temporary, directory), { recursive: true });
  }
  const file = "hkuds--deeptutor.yaml";
  const dossier = parse(await read("data/dossiers/" + file));
  const inventory = parse(await read("data/repositories/" + file));
  await writeFile(join(temporary, "schema/repository-dossier.schema.json"),
    await read("schema/repository-dossier.schema.json"));
  await writeFile(join(temporary, "data/taxonomy.yaml"), taxonomyText);
  await writeFile(join(temporary, "data/repositories/" + file), stringify(inventory));
  const run = async (category: string) => {
    await writeFile(join(temporary, "data/dossiers/" + file),
      stringify({ ...dossier, classification: { ...dossier.classification, primary_category: category } }));
    return spawnSync(process.execPath, [fileURLToPath(new URL("./validate-dossiers.js", import.meta.url))],
      { cwd: temporary, encoding: "utf8" });
  };
  const valid = await run("learning-and-reference");
  assert.equal(valid.status, 0, valid.stderr);
  const drift = await run("developer-tooling");
  assert.notEqual(drift.status, 0);
  assert.match(drift.stderr, /primary category differs from inventory/);
  const unknown = await run("invented-category");
  assert.notEqual(unknown.status, 0);
  assert.match(unknown.stderr, /unknown primary category/);
  for (const [field, expected] of [
    ["ecosystem", /unknown ecosystem/], ["interface", /unknown interface/], ["kind", /unknown project kind/],
  ] as const) {
    const invalid = structuredClone(dossier);
    if (field === "ecosystem") invalid.classification.ecosystems = ["not-a-product"];
    if (field === "interface") invalid.usage.interfaces = ["none"];
    if (field === "kind") invalid.project.kind = "monorepo";
    await writeFile(join(temporary, "data/dossiers/" + file), stringify(invalid));
    const result = spawnSync(process.execPath, [fileURLToPath(new URL("./validate-dossiers.js", import.meta.url))],
      { cwd: temporary, encoding: "utf8" });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, expected);
  }
});
