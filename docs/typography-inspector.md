# Article typography inspector

The inspector is the `agent-typography-inspector` package. The site mounts its React panel inside the font panel in [`editorial-font-switcher.tsx`](../apps/web/src/app/editorial-font-switcher.tsx) and passes the selectors and tokens in [`typography-inspector-config.ts`](../apps/web/src/app/typography-inspector-config.ts). It is installed from the packed build at `vendor/agent-typography-inspector-0.0.0.tgz`.

## Using it

Open a blog article and choose the circular **Aa** typography button at the bottom right (accessible name: **Typography**). The inspector starts with native heading trim, matching the published editorial default. The blog title and authored h2–h4 use `text-box-trim: trim-both` and `text-box-edge: cap alphabetic` where both are supported; older browsers retain untrimmed CSS. **Close typography** hides the controls while keeping the inspector mounted, so spacing, trim, selected block and overlay choices remain active. **Show typography** reopens the same controls. **Reset preview** in the panel toolbar remounts the inspector, which clears article spacing and trim overrides and removes overlays; saved font preferences remain selected. Leaving the article also tears down its preview. Preview state is not stored across a page reload.

The rounded panel is 360px wide where space allows, with a scrolling controls area capped at 480px and a fixed toolbar. The toolbar's **Animate** switch (accessible name: **Panel animation**) enables or disables the 260ms Motion pointer-open/close fade and subtle scale. Reduced motion keeps the fade without scaling. Keyboard opening, closing and Escape are instant. Escape also returns focus to the circular launcher. Measured overlays never animate.

The package's selects are rendered through the site's [`InspectorSelect`](../apps/web/src/app/typography-inspector-select.tsx), so they keep the 44px minimum height, 12px corners and inset chevron of the font selects.

On any blog article, **Ctrl/⌘ + Shift + U** toggles content boxes and spacing guides together, even before opening the panel. If either is off, the shortcut turns both on; if both are on, it turns both off. The first use keeps the controls minimized so the article stays visible. The panel's checkboxes stay in sync with the shortcut. Typing in inputs, selects, textareas or editable content, composing text, and holding the shortcut do not toggle overlays. Chat routes keep the typography control hidden.

## What it measures

Font metrics come from the browser, not from font files. Cap height and x-height are read with a `1cap` by `1ex` probe element; ascent and descent come from canvas `fontBoundingBoxAscent` and `fontBoundingBoxDescent`. This covers every font the page renders, including system fonts and variable fonts, and needs no metrics route or build step. Chrome reports ascent and descent rounded to whole pixels, so those two guides can differ from the font file's values by up to half a pixel.

**Leading trim** compares two modes: **Native CSS** and **Trim off**. Trim off suppresses the published native trim so the comparison is against untrimmed text. The scope is headings or headings and text. Embedded component interiors (`[data-prose-exclude]`, code, tables, figures, asides) are never trimmed. The mode table measures offscreen clones at the current width. DOM Ranges locate wrapped lines, and zero-size inline probes in the clone measure baselines without modifying React-owned text. The guides are font-wide lines, **not rendered glyph ink bounds**.

**Vertical rhythm** starts at **Current**, the blog’s published golden-ratio spacing. **Golden ratio · 1.618** uses the same CSS, so switching between the two keeps the article in place. Body line height is 1.618 times the responsive body text size. Paragraph gaps, margins around grouped blocks such as lists and code, and the space before an h2 use 1, 1.618 and 2.618 times the body text size, respectively. The margin after an h2–h4 is the body text size divided by 1.618. The CSS applies these values when the article loads, and **Reset preview** restores them.

The inspector also previews **Compact**, **Airy**, **4px spacing grid**, **8px spacing grid** and **Fluid spacing · responsive**. **Fine-tune spacing** holds heading leading, body leading and space-between-blocks sliders. Moving one switches to **Custom**. Leading changes go through the `--blog-leading-*` tokens on `.ui-article-typography`. Preview margins are set inline on owned blocks and removed on reset. Zero margins and embedded component interiors are preserved.

**Overlays** draw the inspected block's guides, gaps between blocks (optionally inside components), reading-column edges, and boxes for all visible content with optional font guides. Open shadow roots are included. Overlays are drawn by the package into its own element and never change component styles.

Both trim and rhythm CSS can be exported. Exports are font and viewport snapshots; adapt them to the article's responsive tokens before adopting them.

## Review against design.md

**Review this page** in the panel runs the package's typography rules and audits the article against the repository's `design.md`. [`typography-design.tsx`](../apps/web/src/app/typography-design.tsx) reads and parses `design.md` while blog articles are statically generated, so the read happens at build time and never in a request. Each article passes the result through [`TypographyDesignSource`](../apps/web/src/app/typography-design-context.tsx) to the font panel; other pages carry no design data. Only roles mapped to a selector under `roles` in `typography-inspector-config.ts` are sent to the client. If `design.md` cannot be read, the panel still runs the default rules without the audit.

The default rules are the measurable ones from the [better-typography skill](https://github.com/jakubkrehel/skills/tree/main/skills/better-typography) (MIT): leading by role, a 45ch to 60ch measure, weight 400 or heavier under 18px, heading sizes that descend with level, no `text-wrap: balance` on paragraphs, unitless line-height, 16px inputs and tabular figures on numeric cells. Its heuristics (letter-spacing by size) and the package's own spacing rules (heading proximity, paragraph gap) are off until enabled. Source-only rules such as punctuation characters stay with the skill.

Each finding names the rule, its severity, the measured and expected values, the reason, the fix and the skill section it comes from. Checks the tool could not run are listed as not verified. Fluid sizes are compared with the `clamp()` value at the current viewport width. A role whose selector matches nothing on the page is reported as not on this page.

## Agents

The panel is a ui-sdk primitive. Its agent snapshot exposes trim mode, scope, selected target and preset, and the actions `setTrimMode`, `setScope`, `selectTarget`, `setPreset`, `setRhythm`, `setOverlay` and `reset`.

## Differences from the previous in-repo inspector

- Capsize trimming and its mode are gone; native CSS trim is the only trim.
- The metrics API route, the production metrics build step and the font-file list are gone.
- The spacing-preset comparison table is not in the panel.

## Motion audit

The `improve-animations` and `find-animation-opportunities` audit keeps diagnostic measurements and typography comparisons instant. `packages/ui/src/components/typography.tsx` owns static visual roles; motion belongs to the interactive consumer. The panel already stays outside page view-transition animations. Its optional surface animation is controlled independently by **Panel animation**.

| Candidate | Gate decision |
| --- | --- |
| Keyboard overlay toggle | Keep instant: keyboard actions must not wait on animation. |
| Content boxes, baselines and gap guides | Keep instant: interpolated coordinates would misrepresent the measured layout. |
| Font, trim and spacing comparisons | Keep instant: users need to compare the final typography and exact gaps. |
| Panel surface | Optional pointer transition: 260ms Motion opacity and scale from 0.97, using the existing page easing; reduced motion keeps only the fade. |
| Native disclosures | Keep stable: dense diagnostic content needs no decorative reveal. |

The animation switch changes only the panel surface. It does not interpolate font size, line height, margins, trim, content boxes or spacing guides.
