# Conrad Challenge China 2026–27 — Cyber-Technology & Security

> **Deadline Alert:** Preliminary Materials Submission closes **December 25, 2026** (all deliverables must be submitted in **English** on the Conrad AwardsPlatform).

## Competition Timeline (China Division — Season 7)

| Milestone | Date | Status |
| :--- | :--- | :--- |
| Regular Registration Close | Dec 14, 2026 | Completed |
| **Preliminary Submission (4 Deliverables)** | **Dec 25, 2026** | **In Progress (7-Day Sprint)** |
| China National Finalists Announced | Jan 20, 2027 | Upcoming |
| Finalist Materials & Power Pitch Deck Due | Feb 27, 2027 | Upcoming |
| China National Final Summit (On-site) | Mar 11–14, 2027 | Upcoming |
| Global Innovation Summit (Houston, USA) | Apr 21–24, 2027 | Upcoming |

## Judging Rubric Weights

- **Innovation (30%)** — Originality, technical differentiation, clear value over existing tools
- **Storytelling & Professionalism (20%)** — Human-centered problem framing, clarity, polish
- **Practicality (20%)** — Technical feasibility, proof of concept / working demo, realistic roadmap
- **Marketing Strategy (20%)** — Target customer persona, go-to-market plan, competitive positioning
- **Financial Understanding (10%)** — Unit economics, cost structure, realistic pricing & revenue model

## Repository Structure

```text
├── deliverables/
│   ├── 01-lean-canvas.md            # Deliverable 1: Lean / Innovation Canvas
│   ├── 02-innovation-brief.md       # Deliverable 2: Innovation Brief (core scoring doc)
│   ├── 03-innovation-video-script.md# Deliverable 3: 3–5 min Innovation Video script & storyboard
│   └── references.md                # Citations, data sources, expert interviews
├── website/                         # Deliverable 4: Product Webpage (Vite + TypeScript, GitHub Pages ready)
├── prototype/                       # Working Proof-of-Concept / Cyber demo scripts (Python)
└── .github/workflows/deploy-pages.yml # Automatic GitHub Pages deployment
```

## 7-Day Sprint Plan (Dec 18 – Dec 25)

- **Day 1 (Dec 18):** Lock topic, target user, and core technical differentiator; complete `01-lean-canvas.md`.
- **Day 2–3 (Dec 19–20):** Build working proof-of-concept / interactive demo in `prototype/` and `website/`.
- **Day 4 (Dec 21):** Draft `02-innovation-brief.md` + collect verifiable data & citations in `references.md`.
- **Day 5 (Dec 22):** Polish Product Webpage (`website/`) and deploy live via GitHub Pages.
- **Day 6 (Dec 23):** Record & edit 3–5 min Innovation Video using `03-innovation-video-script.md`.
- **Day 7 (Dec 24–25):** Final QA (word limits, video permissions, live website check) & submit early on AwardsPlatform.

## Quick Start

### Product Webpage (`website/`)
```bash
cd website
npm install
npm run dev      # Local preview
npm run build    # Production build (outputs to website/dist)
```

### Prototype (`prototype/`)
```bash
python3 -m venv prototype/.venv
source prototype/.venv/bin/activate
pip install -r prototype/requirements.txt
```
