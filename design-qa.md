# Cover design QA

**Source:** `C:/Users/15079/.codex/generated_images/cube-type-3d4a5ea8/cube-cover-cobalt.png` (2160 × 1350) and `cube-cover-cobalt-mobile.png` in the same folder (630 × 1275).

**Rendered evidence:** in-app browser comparison `http://127.0.0.1:4173/.qa-local/compare.html`. Each pair is in the same screenshot: source left, live page right, with the same opening quote. Sources normalized to 1440 × 900 and 420 × 850 equivalent CSS pixels (source scale 1.5×); live iframes use those exact CSS viewport sizes. Presentation scales the pairs equally (desktop 40%, phone 60%). Additional focused screens inspected directly at mobile and tablet sizes.

**Findings and changes**
- Initial Windows capture showed a white scrollbar strip on the cover, shrinking the field and interrupting the solid edge. The cover now hides only the scrollbar chrome; the quote library still scrolls by keyboard and normal page gestures. Final comparison shows an uninterrupted field.
- Initial typography sat slightly high. After aligning offsets and the second-line size, the full and focused comparison shows the approved two-line hierarchy, clear punctuation, matching color balance, and sufficient bottom/side margins. Live Noto Sans SC and system English metrics differ lightly from the raster artwork (P3, accepted). Chinese and English remain selectable and dynamic.
- No cover illustration exists in the source; the production cover uses no images. Cream, lime, and cobalt match the reference RGB samples. CTA wording and bilingual text match at this daily state.

**Interaction checks**
- Production app functionality was exercised against the local dev build: same-day reload, Page Down into the quote library, entry navigation, three ZBLS and two ZBLL entries, formula single-step control and alternate formula selector, timer start/stop via keyboard, tablet layout, 3D turn and reset. Tested at 390 × 844 and 820 × 1180 without horizontal overflow; spot checked the 1440 × 900 document extent. No console warning or error on these final exercised paths.
- Beijing midnight/rollover, legal formulas, equivalent alternate ZBLL algorithms, and ordered scores with penalties pass in `tests/cube.test.mjs`. The browser date-picker submission flow was not completed in this test pass. No claim is made about physical-device browser testing.

final result: passed
