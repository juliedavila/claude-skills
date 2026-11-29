# Intake: Seeing the Package

The review is only as good as the look. Get a rendered view of every artifact before judging any visual, run the inventory, and build the proposal map before applying a lens.

## Getting a rendered view

| Artifact | How to see it |
|---|---|
| PDF (decks, documents, printed pages) | Read with the Read tool, which shows page images, so charts, diagrams and layout come through. It reads at most 20 pages per call: for longer files, read in page ranges until the end, and never review from the first chunk alone. A deck exported to PDF usually loses its speaker notes; say so in the header and ask for the `.pptx` if the notes matter to the story. The inventory tool does not read a PDF: write the inventory by hand from the page images, counting visuals by kind. |
| `.pptx` | Run the extract tool on it (see "Running the extract tool" below) for slide text and speaker notes, and again with `--inventory` for a per-slide count of pictures, charts, diagrams, tables and words. Neither shows the visuals. Ask for a PDF export, or screenshots of the slides that carry figures; if none can be had, review the text and the inventory and say in the header that no visual was seen as rendered. |
| `.docx` | Run the extract tool on it for the body, and with `--inventory` for figures and tables per top-level section. Same rule: judge figures from a PDF export or images, not from the extract. |
| Markdown, text, ADR, RFC | Read directly, and run the extract tool with `--inventory` for figures, tables, callouts and code blocks per section. The tool cuts sections on the file's own heading level. Mermaid, ASCII and image links are the visual layer; read each one as a figure. Follow relative links to the images and read them, in Quick as well, since an embedded image is part of the artifact. When the Markdown is the source of a styled site, review it under the HTML row below: from source, and say so. |
| HTML pages | If a browser tool is available, open the page and take screenshots at the width the reader will use (and at phone width when the page is public). Otherwise run `--inventory` on the file and read the source: `<figure>`, `<img>` with its `alt`, inline `<svg>`, `<table>` and the heading structure, and say the review is from source, not from rendering. |
| Images, screenshots, single figures | Read with the Read tool. There is no tool inventory for an image; the inventory is what you see. Record what the figure claims and how it encodes it (which channel carries the finding). |
| Links (Google Slides, Docs, Figma, Notion) | Use whatever connector is available. If none can reach it, ask for an export. Do not review from the title. |
| Dashboards and data exports | A dashboard is reviewed from a screenshot. A spreadsheet or CSV that feeds a chart is read only to check integrity findings (lens 4), never as the visual itself. |

## Running the extract tool

`Tools/extract.ts` is in this skill's own folder, the folder that holds this file. The working directory is the user's project, so a relative path will not find the tool. Run it by the absolute path of this skill's folder:

```
bun <absolute path of this skill's folder>/Tools/extract.ts deck.pptx
bun <absolute path of this skill's folder>/Tools/extract.ts --inventory deck.pptx
```

The inventory takes `.pptx`, `.docx`, `.md` and `.html`. For a PDF or an image it prints a line saying it has none, and you count from the rendered pages.

The tool needs Bun, and `unzip` on the path for `.pptx` and `.docx`, which macOS and most Linux distributions have. Without Bun, `unzip -p deck.pptx 'ppt/slides/*.xml' 'ppt/notesSlides/*.xml'` prints the raw XML of the slides and the notes, and `unzip -p doc.docx word/document.xml` prints the document's. The text sits inside the `<a:t>` and `<w:t>` tags. Slides come out in the archive's order, which may not be slide order. Without Bun there is no tool inventory either: count the visuals by kind from the rendered view, and say in the header that the inventory was made by hand.

## The proposal map

Before any lens, write a short map. It becomes the second section of the review, after the Overall read, and the reference every finding points back to. The Quick workflow says which of these items it uses.

1. **What it is, who reads it, and its stage.** Deck, document, page, one-pager; the reader; the medium (projected, laptop, phone, print) and whether the artifact is read with or without a presenter; and the stage: a working sketch or early draft, a version made for a decision or a review, or something already published or in use. Infer and say so where the package does not state it.
2. **Purpose.** The decision, understanding or action the artifact exists to produce, in the authors' own words where they give them.
3. **The story in one paragraph.** What the reader is meant to believe at the end, and the three to five moves that get them there. This is what the visual sequence is tested against in lens 6.
4. **What the authors control.** Template, brand, chart tool, length limits, and whether the rendering target can carry figures at all (images, Mermaid, inline SVG, table captions). On a site built from source this last fact decides whether any "add" hole is actionable; when it is unknown, it is the first question for the authors. Take stated constraints as given; if none are stated and the artifact looks templated, note the inference. What is fixed here is what the fixed-template rule in `Lenses.md` keeps out of the holes.
5. **Visual inventory.** One row per visual (chart, diagram, table, image, icon set, callout box): where it is, what kind it is, the message it carries in one sentence (or "none stated"), and the channel that carries the finding (position, length, color, text). The `--inventory` tool gives the counts for `.pptx`, `.docx`, `.md` and `.html`, and for a PDF or an image you count from the pages; the message column is always written by hand from the rendered view. "The three that matter most" means the three that carry the most of the argument.
6. **Passages that want a visual.** Every stretch of prose that is a sequence (steps, a timeline, a flow), a comparison (options, before and after, cohorts), a structure (components, hierarchy, who talks to whom), a quantity or a trend, or a location. Note where it is and what kind of visual it is asking for. These become candidate holes. A quantity is trapped only when the reader is asked to compare it with something (another number, a baseline, a target, itself over time); a single cited figure used as evidence stays in its sentence.
7. **Claims.** The things the artifact says the visuals show, each with its citation. These are what lens 4 tests.
8. **Gaps.** What a reader would expect and cannot find: a summary visual at the decision point, a legend, a source line under the data, alt text on a public page.

## Multi-artifact packages

- Note where artifacts disagree (the deck's chart and the appendix table give different numbers; the diagram shows three services and the text names four). A contradiction is a finding in itself.
- Treat the most detailed artifact as the source of record for facts and the deck as the source of record for what the decision-makers will see. A figure that is clear in the appendix and absent from the deck is worth a line.
- Cite as `deck s7`, `deck s7 fig`, `doc fig 3`, `doc §3.2`, `page §Results`, `dashboard panel 2` so the authors can find each reference. For a plain Markdown file, cite the section heading plus the line number; a line number alone is never enough, since it moves.
- A contradiction between a visual and the text it sits beside, on something the decision depends on, is High severity: readers trust the picture, so a wrong picture beats a right sentence.
