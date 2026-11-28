# Taxonomy

Classification describes the whole starred collection, not only AI-related
projects.

- `primary_category` answers what the repository primarily helps someone do.
- `topics` describe concepts and cross-cutting features.
- `use_cases` describe what a developer would use the project to accomplish.
- `technologies` identify central implementation ecosystems.

Every analyzed repository has exactly one primary category. Topics, use cases,
and technologies are multi-value fields. Cross-cutting concerns belong in those
fields rather than being represented as multiple primary categories.

The controlled values live in [`data/taxonomy.yaml`](../data/taxonomy.yaml).
Taxonomy version 2 contains 19 purpose-based categories; definitions and
boundaries are in [the classification guide](classification-guide.md).
Inventory and dossier categories must match, as enforced by validation.
New values should be introduced only after reviewing whether an existing value
already represents the concept.
New topics also need a targeted backfill review; new primary categories require
approval and a review of affected existing records. Topics have no arbitrary
per-repository limit or minimum number of repositories.

The learning topic describes teaching, tutoring, guided practice and educational
material, not machine learning. It is assigned from evidence rather than copied
to every reference directory. Interface and resource-form topics remain unchanged
in this migration; kind, interface normalization and ecosystems are separate work.

Topics are grouped for readability, but the groups are not stored on a
repository record. The vocabulary covers agent systems, agent development,
interfaces, capabilities, protocols and providers, operations and security,
developer workflow, general software development, UI and product concerns,
and learning resources.

Use the most specific supported topic. For example, prefer `coding-agents` to
the broader `ai-agents` when coding is the project's defining purpose. Use
`web-ui`, `web-search`, or `codebase-search` for those specific concepts;
retain `web` or `search` only when the repository genuinely concerns the
broader domain. Interface topics such as `desktop-app` are distinct from
implementation technologies and from development domains such as
`desktop-development`.

## Version 2 migration

On 2026-11-28, all 380 dossier and inventory primary categories were aligned
with the 19 purpose-based categories. The learning topic was backfilled into
38 instructional projects, with commit-pinned evidence in inventory analysis.
Other topics, imported facts, curation, project kinds, interfaces, source commits
and original research timestamps were preserved; this was not a metadata refresh.

The most specific corrections include BAML in developer-tooling, DeepTutor in
learning-and-reference, CloakBrowser in automation-and-tools, DocETL in
data-and-processing, and the informed-patient skill in productivity-and-content.
Electric remains provisionally data-and-processing with needs-review because its
agent-platform description and sync-engine README still differ. The existing
DDD modelling guide license conflict also remains needs-review.

Generated category paths and category filter values changed. Old category URLs
are not aliases: the broad former AI category split across several new purposes.
Repository identities, topic URLs and repository anchors did not change.
