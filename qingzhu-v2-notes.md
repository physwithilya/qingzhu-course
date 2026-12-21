# 青竹 — Qingzhu 2.0 lesson 02 design pilot

Experimental URL: `lesson-02-preview.html`. Original course and its ProgressMe links remain unchanged.

Baseline commit: ba877bb26d0fec282bb8173424053c7b0589d446 (December 20, 2026).

- Same lesson-02 data, exact standalone human word recordings, textbook scans, homework answers, original listening tracks and free writing boards as the original page.
- New experimental bundle and stylesheet only; storage prefix `qingzhu-v2:`. Student attempts are not mixed with original lesson.
- Original audio controls unchanged; extra waveform player plays the exact matching human word recording. Microphone recording is optional, local to the browser, with no upload and no pronunciation score.
- Hanzi Writer 3.7.3, hanzi-writer-data 2.0.1 (lesson-only data), WaveSurfer 7.8.6, Swiper 11.2.10, SortableJS 1.15.6. All downloaded as pinned npm packages and served from this repository.
- Fonts: Fontsource Cormorant Garamond 5.2.8 and Manrope 5.2.10. Cyrillic + Latin WOFF2 subsets. Separate notices in v2-vendor.
- Hero photograph generated for the pilot; no external image requests.
- License notices included in v2-vendor, including the Arphic Public License for the character data. The course's audio attribution is preserved.

The pilot adds handwriting order practice, swipeable vocabulary cards, visual audio playback and local microphone practice, and three draggable number-building tasks. It does not replace the original course or change the number of assessed classwork/homework tasks. The new optional practice tools are not included in the existing homework score/export.
