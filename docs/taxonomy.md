# Taxonomy

Classification describes the whole starred collection, not only AI-related
projects.

- `primary_category` answers what the repository primarily helps someone do.
- `topics` describe concepts and cross-cutting features.
- `project.kind` describes the primary deliverable, not the repository layout.
- `usage.interfaces` describes normalized interaction surfaces.
- `classification.ecosystems` records documented named-product associations.
- `use_cases` describe what a developer would use the project to accomplish.
- `technologies` identify central implementation ecosystems.

Every analyzed repository has exactly one primary category. Topics, use cases,
and technologies are multi-value fields. Cross-cutting concerns belong in those
fields rather than being represented as multiple primary categories.

The controlled values live in [`data/taxonomy.yaml`](../data/taxonomy.yaml).
Taxonomy version 3 retains the 19 purpose-based categories; definitions and
boundaries are in [the classification guide](classification-guide.md).
Inventory and dossier categories must match, as enforced by validation.
New values should be introduced only after reviewing whether an existing value
already represents the concept.
New topics also need a targeted backfill review; new primary categories require
approval and a review of affected existing records. Topics have no arbitrary
per-repository limit or minimum number of repositories.

The learning topic describes teaching, tutoring, guided practice and educational
material, not machine learning. It is assigned from evidence rather than copied
to every reference directory. Interfaces and resource forms have separate axes.

Topics are grouped for readability, but the groups are not stored on a
repository record. The vocabulary covers agent systems, agent development,
interaction capabilities, protocols and providers, operations and security,
developer workflow, general software development, UI and product concerns,
and learning resources.

Use the most specific supported topic. For example, prefer `coding-agents` to
the broader `ai-agents` when coding is the project's defining purpose. Use
`web-search` or `codebase-search` for those specific concepts;
retain `web` or `search` only when the repository genuinely concerns the
broader domain. A desktop interface is distinct from implementation technologies
and development domains such as `desktop-development`.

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

## Version 3 migration

The second 2026-11-28 pass migrated all 380 dossiers to schema v3. The catalog
and search-index contracts are now v2; the inventory contract remains v1.
Kinds, interfaces and ecosystems are validated against taxonomy.yaml, not
independent hardcoded lists in the UI. GitHub tags remain imported author data.

Interface/form topics cli, tui, terminal, web-ui, desktop-app, mobile-app,
libraries, frameworks, starter-templates, curated-lists and courses were retired
in favor of the corresponding axes. Their old Markdown topic URLs are removed;
use the web kind/interface filters. Other topics remain, without a count cap.
Public Markdown detail pages also show interfaces and ecosystems.

Kinds and interfaces were normalized from existing reviewed descriptions, with
specific corrections for mixed collections. Ecosystems reuse explicit reviewed
claims and targeted pinned README/installation checks, not blanket matching of
GitHub tags. An empty association list means none established in this pass, not
incompatibility. This is an informative overview, not an exhaustive compatibility
matrix. Source commits and original research times were not refreshed merely
because the representation changed. Imported metadata and personal data were
not modified. Electric and the DDD guide remain needs-review.
