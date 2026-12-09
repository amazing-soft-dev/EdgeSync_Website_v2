export const steps = [
  ["Write locally.", "Your app commits its change and an EdgeSync event in the same SQLite transaction. Either both are saved or neither is."],
  ["Hold durably.", "Events stay on disk, ordered and prioritized, for as long as the link is down."],
  ["Sync when possible.", "When a link appears, the agent pushes and pulls changes. The highest-priority changes go first, compressed and resumable."],
  ["Verify everything.", "The receiver checks the node identity, its authorization for that dataset, payload integrity and schema version. Duplicates are discarded safely."],
  ["Reconcile explicitly.", "Concurrent changes are handled by the policy you declared: merge the fields, apply a domain rule, or send it to review."],
  ["Audit and resume.", "Every apply, rejection and resolution is recorded. An interrupted transfer resumes from the last checkpoint."],
] as const;

export const capabilities = [
  ["Local-first by default", "Reads and writes hit local SQLite. The hub is an optimization, not a dependency."],
  ["Durable outbox and inbox", "Delivery is at least once and apply is idempotent. A replayed event never produces a second business effect."],
  ["Declared conflict policies", "Per data type: field merge, domain rule, CRDT where it is safe, last-write-wins only if you opt in, or human review."],
  ["Priority-aware transfer", "Mission-critical events go before bulk data and telemetry. Transfers are chunked, compressed and resumable."],
  ["Store-and-forward relays", "Data can hop edge to site to hub and is held safely at every step."],
  ["Security in the design", "mTLS node identity, per-dataset authorization, signed event envelopes, FIPS 140-3-capable crypto."],
  ["Operable offline", "Status, audit and conflict queues are available locally and through the CLI. The control plane runs air-gapped."],
] as const;

export const comparison = [
  ["Conflicts", "Automatic merge or last-write-wins, hard to audit", "A declared policy per data type, plus a review queue and audit trail"],
  ["Dependencies", "Cloud control plane or vendor service", "Self-hosted, no phone-home, air-gap install"],
  ["Data model", "Documents or messages", "Relational SQLite rows plus an event log"],
  ["Lock-in", "Proprietary protocol", "Open wire protocol and Apache-2.0 core (planned)"],
] as const;

export const statuses = [
  ["Protocol and consistency-model spec", "In progress"],
  ["Store-and-forward transport and relays", "In development"],
  ["Two-node prototype (outbox, checkpoints, dedupe)", "In development"],
  ["Deterministic simulation and DDIL fault harness", "In development"],
  ["Conflict policies and review queue", "Planned"],
  ["mTLS identity, authorization, signed envelopes", "Planned"],
  ["Air-gapped control plane", "Planned"],
  ["FIPS build, SBOM, signed releases", "Planned"],
] as const;

export const problems = [
  ["The app stops", "when it cannot reach the central service."],
  ["Changes vanish", "when a node restarts mid-transfer."],
  ["Retries duplicate", "orders, work items and inventory counts."],
  ["Concurrent edits overwrite each other", "and nobody can tell which one won or why."],
  ["Bulk transfers starve", "mission traffic on a thin link."],
] as const;

export const faqs = [
  ["Is EdgeSync available today?", "Not yet. We are building the prototype with design partners. See the status table."],
  ["Is it open source?", "We plan to release the core engine, wire protocol and SDKs under Apache-2.0. Enterprise features will be commercial: the control plane, review UI and hardened builds."],
  ["Does it need a cloud connection?", "No. Install, licensing, updates and management are designed to work fully air-gapped."],
  ["How is EdgeSync different from a message broker?", "Brokers move messages. They do not know about your database. EdgeSync syncs data: transactional capture in SQLite, idempotent apply into SQLite and PostgreSQL, conflict detection with declared policies, a review queue and audit trail, and priority scheduling for thin links."],
  ["Do I need extra infrastructure?", "No. The EdgeSync agent is a single process next to your app, and the hub runs beside your PostgreSQL. Relays are optional."],
  ["Do you guarantee exactly-once delivery?", "No one honestly can across unreliable networks. EdgeSync guarantees at-least-once delivery with idempotent apply, so a duplicate never produces a second effect."],
  ["Is EdgeSync certified?", "No. EdgeSync is pre-release. It is designed to deploy inside your accredited boundary. We will publish our security posture as we earn it. No Authority to Operate, IL level, FedRAMP or CMMC certification is claimed."],
  ["Can I send you our requirements?", "Yes, but not through the web form. Do not submit classified information, CUI or export-controlled data there. We will set up an appropriate channel on a call."],
] as const;

export const team = [
  ["Jonathan Ellis", "CEO", "Sets the product direction and talks with the teams who will use EdgeSync.", "/images/p-ceo-800.webp"],
  ["Mei Laurent", "CTO", "Owns the engineering plan for an offline-first sync engine.", "/images/p-cto-800.webp"],
  ["Andre Walsh", "DevOps engineer", "Packaging, install, and running the software on disconnected sites.", "/images/p-devops-1-800.webp"],
  ["Camille Duarte", "DevOps engineer", "Release, supply chain, and the path from a build to a site.", "/images/p-devops-2-800.webp"],
  ["Omar Farid", "Backend engineer", "The sync engine: local writes, a durable outbox, and conflict handling.", "/images/p-backend-800.webp"],
  ["Lena Voss", "Data and AI engineer", "How edge records are shaped and checked before they sync.", "/images/p-data-800.webp"],
  ["Patrick Nguyen", "QA engineer", "Checks that what we publish matches what the product can actually do.", "/images/p-qa-800.webp"],
  ["Amina Diallo", "HR manager", "Hiring and the day-to-day of a small engineering team.", "/images/p-hr-800.webp"],
] as const;

export const openings = [
  ["DevOps engineer", "Install, packaging, and running EdgeSync on-prem, at the edge, and air-gapped."],
  ["Backend engineer", "The sync engine: local store, durable outbox, and conflict handling."],
  ["Data and AI engineer", "How edge records are shaped and validated."],
] as const;

export const roles = ["Engineer", "Tech lead/architect", "Program/product", "Security", "Other"] as const;
export const environments = ["Defense/DDIL", "Industrial/energy", "Maritime/transport", "Other"] as const;

export const cuiNotice =
  "Do not submit classified information, Controlled Unclassified Information (CUI), export-controlled (ITAR/EAR) technical data, credentials, or proprietary operational details through this form.";
