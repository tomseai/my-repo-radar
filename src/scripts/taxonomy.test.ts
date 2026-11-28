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

test("taxonomy v2 validates and preserves broad and narrow topics", async () => {
  const validate = new Ajv({ strict: true }).compile(JSON.parse(await read("schema/taxonomy.schema.json")));
  assert.equal(validate(taxonomy), true);
  assert.equal(validate({ ...taxonomy, version: 1 }), false);
  assert.equal(taxonomy.primary_categories.length, 19);
  assert.ok(taxonomy.topics.includes("learning"));
  for (const topic of ["ai-agents", "cli", "mcp", "courses", "forms"]) {
    assert.ok(taxonomy.topics.includes(topic));
  }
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
});
