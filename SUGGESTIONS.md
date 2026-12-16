# Suggestions

These are content and data changes the redesign would benefit from. **None of them has been
applied.** Each one needs your decision, because the redesign changed no text and no data.

Paths that start `~/Projects/` are in the research repositories. Proposed wording is drawn
only from those files; please check it before use.

---

## 1. Copy: from "what it is" to "what I did → what came out"

Several descriptions name a topic without saying what was done or found. The repositories
already hold more specific statements.

**Cryptanalysis of Pairing-Based Additive Masking with Prime-Field Secrets**
(`data/projects.ts`, `pairing-mask-cryptanalysis`)
- Now: "IACR ePrint 2026/2768."
- Proposed: "Three attacks on a pairing-based additive-masking scheme. Two public masked values
  are enough to recover the hidden root of unity and then every key in the transcript.
  Demonstrated in SageMath on a toy model and on BLS12-381."
- Source: `~/Projects/archived/elliptic-curve-mss/README.md`, the "Attacks and computational
  scope" table. The ePrint number stays visible as the link label.

**Hadamard decomposition vs truncated SVD on GPT-2** (`hadamard-gpt2-compression`)
- Now: "Five-stage comparison at equal storage on GPT-2 small."
- Proposed: "At equal storage, which method wins depends on the shape of the spectrum. The best
  usable model (whitened SVD, perplexity 29.3 against 25.17 uncompressed) saves only 6.3% of
  stored size."
- Source: `~/Projects/archived/hadamard-gpt2-compression/README.md`, the "Conclusion" paragraph.

**Lattice Schwinger model simulation (QC4HEP)** (`lattice-schwinger-qc`)
- Now: "Reproduced digital quantum simulation of nonequilibrium Schwinger-model dynamics (VQE,
  VQD, Trotterization, 8 qubits)."
- Proposed: "Reproduced Chen, Cheng & Guo (arXiv:2607.02894): Table I and Figs. 1–8 at N = 8,
  and the critical field up to N = 18. Then studied how a strong electric pulse changes the
  vacuum's response to a weak one."
- Source: `~/Projects/archived/lattice-schwinger-qc/README.md`, "Research Status".

**Dynamically assisted Schwinger pair creation in lattice gauge theory** (`currentResearch[0]`)
- Now: "Pair creation in strong electric fields, studied in the lattice Schwinger model."
- Proposed: "Does dynamically assisted pair creation survive gauge interactions? The free-fermion
  solver reproduces the exact single-pulse result to 0.1% on 1024 sites; the interacting
  solvers come next."
- Source: `~/Projects/active/dase-lgt/README.md`, the research question and "M1 in one
  paragraph".

## 2. A more specific intro sentence

"Exploring interesting systems from first principles." (`components/Hero.tsx`) could describe
almost anyone. Two alternatives, both drawn from text already on the site:
- "I understand things by building them: deriving the model, implementing it, and testing it
  against what's known." (condensed from the About paragraph)
- "Currently: dynamically assisted pair creation in the lattice Schwinger model, at qBITS."
  (from `currentResearch`)

## 3. Schwinger appears three or four times

The Schwinger model shows up in four places: Current research (DASE), Selected work
(QC4HEP), and the Writing posts "The Schwinger Model" and "Dynamically Assisted Schwinger
Effect".

The first two read as near-duplicates. Both are lattice Schwinger studies of electric-pulse
response; the driven study in `lattice-schwinger-qc` is close to the DASE question. A reader
can't tell how they differ. Options:
- Make the difference explicit in the two descriptions: QC4HEP is the reproduction plus a
  driven-pulse study on qubits, and DASE is a new question about interactions. See the
  rewrites in §1.
- Or keep QC4HEP in the Archive, since it is archived, and let Current research carry the
  topic.

The two section titles are also near-duplicates: "Computational Physics" (current research)
and "Computational Physics & Simulation". Renaming one would help, e.g. the first to
"Current research", which is its eyebrow label now.

## 4. Archived and dormant entries in prominent slots

Featured entries now render with a figure. Several of them are archived:
- All four Selected-work repositories live under `~/Projects/archived/`, and the Hadamard
  README says "Status: archived (December 2026). Not maintained."
- Tempest and Janus are marked "Archived" in `data/projects.ts`.

That is fine for a portfolio, but consider either:
- adding the status to the Selected-work data (the layout already has a slot next to the date),
  or
- moving finished work down so that active work leads.

"Optimization (Dormant)" sits in the Archive, which is the right place.

## 5. Posts have no dates

Neither the post frontmatter nor `lib/blog.ts` has a date, so the Writing list shows only a
computed reading time. Adding `date:` to each post's frontmatter would let the list show it;
the row already has a slot for it.

## 6. Small data and format items

- **"Selected work."** The full stop is part of the heading string in
  `components/ProjectSection.tsx`. Every other section title has no full stop, so consider
  dropping it. It was left as-is because it is content.
- **"PAPER"** is stored in uppercase in `data/projects.ts`. Under the new type rules nothing is
  forced to uppercase, so it renders as stored and stands out. "Paper" would match the other
  statuses ("Archived", "Club Project").
- **"(Dormant)"** keeps the parentheses the Archive component has always added.
- **Uppercase section labels on two project pages:** `contributionHeader="FOCUS"` in
  `app/projects/penrose/page.tsx` and `contributionHeader="PHYSICAL MODEL"` in
  `app/projects/janus/page.tsx`. The old design forced every label to uppercase, which hid this.
  Now they render as written, next to "Overview" and "Technology". "Focus" and "Physical model"
  would match.
- **Current research has no `slug`**, so its figure is keyed by `href` (`/blog/dase`) in
  `lib/figures.ts`. Adding a `slug` to `ResearchEntry` would make the mapping uniform.
- **The GeantPy project page** (`/projects/geantpy`) exists but nothing on the home page links
  to it: its Archive row points to GitHub. Consider linking the row to the page.

## 7. Contact: show the email address

The spec allows showing the email as copyable text, since it is in `data/socials.ts`. It is not
shown, because doing so adds new visible text (the address). If you want it, the Contact row can
show `harliv.research@gmail.com` beside "Email".

## 8. Assets and dependencies

- **`public/images/social-card.png`** still says "AI" in its artwork, which the earlier content
  pass removed from the site's text. It needs a new image. That is content, so it was not
  touched.
- **Figure captions to confirm:**
  - Penrose: the caption names no metric. The source image is
    `~/Projects/archived/Penrose/docs/gallery/realtime_kerr.png`, but the README's alt text
    calls it a Schwarzschild render. Tell me which and I'll name it.
  - Tempest: I couldn't find this image's source in the repository, so the caption describes
    only what is visible.
- **Unused dependencies:** `framer-motion`, `gsap` and `lenis` are no longer imported anywhere.
  They can be removed with `npm uninstall framer-motion gsap lenis`. `package.json` was left
  untouched. `lucide-react` is still imported by `data/socials.ts`, though its icons are no
  longer drawn.
- **404 page:** the site uses Next's built-in 404. A styled one in the site's chrome would add
  text, so it was not written.
