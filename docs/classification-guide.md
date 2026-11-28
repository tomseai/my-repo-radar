# Classification Guide

The catalog covers all public repositories starred by tomseai, not just AI.
Classification describes purpose and capabilities, not quality or popularity.
Controlled values live in [data/taxonomy.yaml](../data/taxonomy.yaml), version 2.
The dossier structure remains version 2.

## Classification fields

| Field | Question | Cardinality |
|---|---|---|
| primary_category | What does the project primarily help someone accomplish? | Exactly one after review |
| topics | Which capabilities or properties help users find it? | Multiple, without an arbitrary limit |
| use_cases | What practical outcomes does it support? | Multiple |
| technologies | Which implementation ecosystems are central? | Multiple |

Project kind describes form, not purpose. A skill can teach, write prose, audit
security or guide engineering and belongs in the corresponding purpose category.
A runnable course is still learning. A specific purpose takes precedence over
a general AI, framework or implementation label.

## Primary categories

| Category | Includes | Boundary |
|---|---|---|
| coding-agents | Agents creating/editing code and prompt-to-code/app builders | Supervising other agents belongs in agent-workspaces |
| agent-workspaces | Running, supervising, remotely controlling and coordinating agents, sessions and tasks | Instruction packs belong in agent-workflows; programmable construction in agent-frameworks |
| agent-workflows | Agent methods, specs, planning, delivery loops and directly usable skills/hooks/instructions | Domain skills follow their purpose: writing, education, security, etc. |
| context-and-memory | Packing, indexing, retrieving, compressing and retaining agent context | Usage measurement is llm-observability; general storage is data-and-processing |
| automation-and-tools | Browser/computer/mobile automation, web search/scraping and external service tools | AI is not required; document/media transformation uses document-and-media |
| document-and-media | Extraction, processing, transformation and creation of documents, audio, images and video | General writing, note-taking and collaboration apps use productivity-and-content |
| agent-frameworks | Programmable frameworks, SDKs and extensible harnesses for agents and LLM apps | Dedicated language/compiler toolchains such as BAML use developer-tooling; specialized memory and UI use their own categories |
| model-access | Model runtimes, gateways, proxies, routing and access management | Human-facing chat is ai-assistants; measuring calls is llm-observability |
| llm-observability | Agent/LLM traces, evaluations, output comparisons, prompts, tokens and costs | Subjective output comparisons must not be presented as objective benchmarks |
| security-and-safety | Sandboxes, action guards, secrets protection and security audits/scanners | Auth libraries use backend-and-services; using a sandbox alone does not make a QA tool a security product |
| ai-assistants | General-purpose personal AI, chat and research applications | A specific purpose wins: coding, tutoring or agent supervision |
| frontend-and-ui | UI components, rendering, editors, interaction, prototyping and web/native/terminal interface development | A specialized trace viewer can be observability; a general whiteboard is productivity |
| backend-and-services | Backend/API frameworks, auth, commerce, general application runtimes and core application libraries | Includes cross-platform foundations such as Effect/asupersync, not just server-only code; compiler/build utilities use developer-tooling |
| data-and-processing | Databases, storage, CRDT/sync, data pipelines and ETL | Agent memory uses context-and-memory; format-specific extraction uses document-and-media |
| developer-tooling | Editors, terminals, Git, build/lint tools, search, code visualization, languages and compiler toolchains | Agent-focused context preparation uses context-and-memory |
| testing-and-quality | Software correctness testing, mocks, code and interface quality checks | Agent/model behavior evaluation uses llm-observability; vulnerability audits use security-and-safety |
| infrastructure-and-ops | Deployment, cloud/IaC, general workflow engines, durable execution and system monitoring | Dedicated coding-agent work orchestration uses agent-workspaces |
| productivity-and-content | Writing, everyday research/preparation, notes, slides, diagrams, CRM, downloads and collaboration | Tutors and instructional exercises use learning-and-reference |
| learning-and-reference | Tutoring, guided practice, courses, books, explanatory guides and reference directories for learning/discovery | Executable material is eligible; directly usable domain prompts and workflow packs follow their practical purpose |

Mixed collections require inspecting their use. Directly installable
skill/hook/instruction collections can be agent-workflows; directories of links
and independent examples for discovery/adaptation can be learning-and-reference.
An awesome prefix or a legacy curated-list kind is not enough to decide.

Examples: BAML and Bend are developer-tooling. RTK is context-and-memory because
it changes context; ccusage measures usage and is llm-observability. DeepTutor
is learning-and-reference. A health-research/preparation skill is
productivity-and-content, not automatically a course.

## Topics

Preserve useful topics, including broad topics and those used by only one repo.
There is no fixed per-repository count. Include a topic only if the project is
a useful result for someone filtering by that capability or property. GitHub
author tags and names alone do not establish capabilities.

The learning topic covers explicit teaching, tutoring, guided practice,
instructional examples and educational reading. It does not mean machine
learning. Do not assign it automatically to every learning-and-reference entry:
raw directories, extracted-prompt archives and normal product installation docs
do not necessarily have an instructional purpose.

Prefer specific topics when supported; ai-agents can coexist with coding-agents
for discovery. MCP is a protocol topic, not evidence of native integration with
every MCP client. Existing interface and resource-form topics remain valid;
their normalization into separate axes is a later migration.

## Use cases and technologies

Use cases describe normal documented outcomes, not theoretical possibilities.
Technologies identify central languages, frameworks, runtimes or explicit
primary integration targets, not every dependency. A language's ability to
call an LLM does not make it an agent framework.

## Evidence and review

Keep inventory analysis and dossier primary categories synchronized; validation
rejects divergence. Preserve imported facts and curation. Every non-obvious
classification claim needs a precise primary-source URL and verification date;
repository-file evidence should be commit-pinned.

If fit is unresolved, use the closest category provisionally, explain why in
caveats, set dossier research.state and inventory analysis.state to needs-review,
and set inventory classification to provisional. Leave the category null when
purpose itself is unsupported. Never upgrade research confidence or refresh
source timestamps merely because labels changed.

## Evolving the vocabulary

Check existing meanings and synonyms before proposing a new value. Topics may
be extended from evidence, with a targeted backfill review of related records;
no minimum popularity or repository count is required. New primary categories
need approval, inclusion/exclusion rules and targeted review of affected records.
Workers must not invent independent categories. Do not re-research the whole
collection when a focused consistency check is enough.

## Migration scope

Taxonomy v2 changes categories and adds learning. It does not normalize
project.kind or usage.interfaces, or introduce ecosystems. In the later kind
pass, application primarily serves a human, service primarily a program; a
helper administration UI alone does not decide the distinction.
