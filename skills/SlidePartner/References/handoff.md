# Handing a deck to a builder

This skill plans a deck and describes its slides. Something else builds the file: a slide-building skill, a deck artifact type, a presentation connector, a script, a designer. This file covers the hand-off, so that what gets built is the deck that was planned.

Hand off only an agreed storyline and spec. Show the author the titles list first, including any titles the spec added, such as dividers and backup pages. Rebuilding slides costs far more than rewriting a title.

## Choosing the builder

If the author named a builder or a format, use it. Otherwise look at what the session offers and pick by what the deck needs:

| The deck needs | A builder that fits |
|---|---|
| A file to send, edit and present in an office suite | A skill or tool that writes `.pptx`, or a connector to the author's slide service |
| A page to present from a browser or share as a link | A deck artifact type, or an HTML slide framework |
| The organization's template | Whatever can open that template. Ask for the template file before building |
| A read-alone document more than slides, with no format named | A document tool. A dense pre-read often reads better as pages than as slides |

Say which builder you chose and why in one line. If the session has no builder, return the build brief below as the deliverable and say that it is ready for one.

## The build brief

The brief is everything a builder needs and nothing it has to guess. Give it to the builder whole. A builder that starts in a fresh context sees only the brief, so the brief cannot refer to the conversation.

```markdown
# Build brief: <deck title>

**Medium:** <presented live to a large room / talked through at a table / read alone> · **Format wanted:** <for example .pptx, 16:9>
**Audience:** <one line> · **Purpose:** <debrief / decision: the ask>
**Template:** <path or name, or "none">
**Style when there is no template:** <for example "plain, dark text on a light ground, one accent colour for marked elements">
**Fixed by the template:** <fonts, colours, layouts the builder must not change, or "nothing">
**For this medium:** <the one line from the list below>

## Rules for the builder
1. Use every title word for word. Titles are the argument.
2. Build the slides listed, in this order. Add none, drop none, merge none.
3. Put on each slide its title, the text its "On the slide" or "On the page" field lists, its visual with the labels "Shows" names, and its source line. Page numbers and a section tracker are allowed. Add no other sentences.
4. Put "Speaker says" text in the speaker notes field, never on the slide.
5. Draw each visual in the form "Shows" names, with the marked element marked. Where a slide's text names a backup page, make that reference a link to the page.
6. Print every query in full where it first appears on a slide, as `[A3: ...]`. A repeat on the same slide may be shortened to `[A3]`. A query inside speaker text stays in the notes with that text. Invent no numbers, names or dates, and add no axis values or labels that are not in this brief. Page numbers are the one exception.
7. Where a visual needs data that is not in this brief, draw a labelled placeholder box that says what goes there. Where it has part of its data, draw what is given and mark each missing value with its query.
8. Nothing may overlap or run off the slide. Make text smaller or the visual more compact until it fits. Never add a slide to make room: if the content still does not fit, leave it as close as you can and report it under rule 10.
9. "Job", "Stays visible" and "Backup" are context for you. Do not print them.
10. Report anything in this brief you could not do, and every choice you made that it did not cover.

## Slides
<one spec block per slide, in the format from slides.md, numbered 1, 2, 3>

## Appendix
<a divider, then one spec block per backup page, numbered B1, B2, B3. The divider and the backups are listed slides and count under rule 2. The divider carries no page number>

## Open queries
<the numbered author queries, with the slides each one sits on>
```

Rules 1, 2 and 6 are the ones builders break. A builder asked to "make it look good" tends to shorten titles into topics, add an agenda and a thank-you slide, and fill gaps with plausible numbers. Builders also tend to add an axis value or a label the brief did not contain, and to let a table run over a source line.

The line for the medium:

- **Presented live to a large room:** "Titles two lines at most. Body text limited to the listed terms. Everything else the speaker says goes in the notes."
- **Talked through at a table:** "Titles two lines at most. Each page carries its visual and the listed sentences, and every page is numbered. Everything else the speaker says goes in the notes."
- **Read alone:** "Full sentences sit beside the visual they explain. Every page with a number or a factual claim carries its source line. Page 1 is the summary page."

A backup page's title may be a topic ("Sampling method"), because a backup is looked up and does not carry the argument.

## A structured form for scripted builders

When the builder is a script or wants data, give the same content as JSON. This form must carry the whole brief, rules included, because a scripted builder may see nothing else.

```json
{
  "deck": {
    "title": "",
    "medium": "live | small-room | read-alone",
    "format": "pptx-16x9",
    "audience": "",
    "purpose": "",
    "template": null,
    "fixed_by_template": [],
    "style": "plain, one accent colour for marked elements",
    "medium_line": ""
  },
  "rules": ["<the ten rules, word for word>"],
  "slides": [
    {
      "id": "1",
      "appendix": false,
      "kind": "summary | opening | map | claim | case | comparison | objection | risk | decision | discussion | divider | backup",
      "title": "",
      "shows": {
        "form": "",
        "description": "",
        "marked": "",
        "data": null
      },
      "text": [""],
      "notes": "",
      "source": "",
      "backup": [],
      "queries": [{ "id": "A1", "text": "" }]
    }
  ]
}
```

- `id` is "1", "2" for the main line, "divider" for the appendix divider, and "B1", "B2" for backups.
- `kind` uses short names for the kinds in `slides.md`: "claim" is "Claim and evidence", "summary" is "Summary page".
- `text` holds the words for the deck's medium: a few terms for a live deck, the listed sentences for a deck talked through at a table, the sentences for a reading deck. Leave `notes` empty for a reading deck.
- `shows.data` holds the visual's values in a form a script can read, such as table rows or labelled numbers. It is `null` when all of the data is an open query, which tells the builder to draw a placeholder. When part is missing, give the known values and put the query string, such as `"[A9]"`, where each missing value would go.
- `queries` is a checklist. Each query also appears inline in `text`, `notes`, `shows` or `source`, and the builder prints it there.
- `backup` lists the ids of the backup pages this slide refers to.
- The spec's "Job" and "Stays visible" fields are left out on purpose. They guide the author and the planner, and a builder has no use for them. When a deck is rendered for both media, write one JSON file per rendering.

## Check what came back

A built deck is a new artifact, and the builder may have changed it. Before returning it to the author, check it against the brief. Read the built file: extract its text and notes, and look at the slides as rendered.

**Getting a rendered view.** Use whatever the session has: the builder's own preview, an export to PDF or images, the operating system's file preview, or a screenshot of the file open in its application. If `VisualizeReview` is installed, its Intake file lists the options by file type. If nothing renders, run the text checks, mark check 5 as "not seen", and say plainly that overlap and overflow were not checked.

1. **Count and order.** The same slides, in the same order, appendix included. Flag anything added or dropped.
2. **Titles.** Each title matches the brief word for word. Then run the titles test on the main line of the built deck.
3. **Words.** Each slide carries what rule 3 allows and no more. For a live deck, the script is in the notes. For a reading deck, the sentences are on the page: count the words and confirm that any reading time the summary page states matches the count at about 240 words a minute.
4. **Queries.** Every query is visible where the brief put it. No number, name or date appears that the brief did not contain.
5. **Visuals and fit.** Each visual has the form the spec named, with the marked element marked. Placeholders are labelled. Nothing overlaps, and nothing runs off the slide or over another element. This check needs the rendered view.
6. **Lifts out.** Each slide with a number carries its units, date and source. A source or date that is still a query counts as open and is listed for the author.

Fix what fails by sending the builder the specific slide and the rule or check it failed. Do not restyle the deck yourself. Then return the deck with a short note:

```markdown
**Built:** <file or link> with <builder> · <n> slides plus <m> appendix pages
**Checked against the brief:** count and order · titles · words · queries · visuals and fit (<rendered, and how / not seen>) · lifts out
**Differences from the brief:** <none, or each one, and whether it was fixed or accepted and why>
**Still needs you:** <open queries by slide> · <visuals that are placeholders>
**Not checked:** <for example chart accuracy, brand compliance, how it projects>
```

For the visual layer of the built deck, offer `VisualizeReview`. For the words on it, offer `WritingPartner`.

## When the author edits the built deck

The built file becomes the source of truth once the author starts editing it. If they come back for another round, read the current file first and update the storyline from it, so that the plan and the deck do not drift apart.
