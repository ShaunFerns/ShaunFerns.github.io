# Academic profile — education, research and practice

**Live website:** [shaunferns.github.io](https://shaunferns.github.io/)

This repository hosts a personal academic portfolio focused on learner-centred education, strategic educational leadership, curriculum development, academic advising, digital innovation and knowledge exchange within and beyond higher education. It is a curated account of academic practice and scholarship, rather than a comprehensive CV or publication database.

## Lionsa: Curriculum Intelligence & Enhancement

[Lionsa](https://shaunferns.github.io/lionsa/) is a suite of ten browser-based academic decision-support tools for curriculum design, assessment, learning pathways, inclusion and enhancement. Educators can try the built-in fictional programme before entering their own data. [Read the public user guide](lionsa/README.md) or [explore the academic rationale](https://shaunferns.github.io/lionsa/about/).

## Website structure

| Page | Focus |
| --- | --- |
| [Home](index.html) | Academic introduction, four areas of practice, doctoral research and featured scholarship |
| [Institutional transformation](institutional-transformation.html) | University Education Model, curriculum development, educational leadership and learner partnership |
| [Academic advising](academic-advising.html) | BA Arts academic advising, flexible pathways, Project SPADE and the Arts Story prototype |
| [Educational technology](educational-technology.html) | Curriculum intelligence, digital learning, game design, conference scholarship, digital heritage and community knowledge exchange |
| [Teaching and scholarship](teaching-scholarship.html) | Practical Handbook Series, educational practice, professional learning and selected scholarly outputs |
| [Publications and scholarly contributions](publications.html) | Bibliographic reference record, including UEM publications, scholarly outputs and educational resources |
| [Teaching practice](teaching-practice.html) | Selected teaching examples, student reflections and videos |
| [Teaching resources](teaching-resources.html) | Learning activities, tutorials and educational tools |

The shared design is maintained in [profile.css](profile.css). The site uses static HTML and CSS with GitHub Pages; no application build is required for the main academic pages.

## Connected projects and profiles

- [PhD research website](https://shaunferns.github.io/phd-research-site/) — separate research website, linked from the academic homepage.
- [First Semester: An Arts Story](https://shaunferns.github.io/an_arts_story/geo/) — playable educational game prototype, work in progress.
- [ORCID](https://orcid.org/0000-0002-2040-1675), [TU Dublin research profile](https://researchprofiles.tudublin.ie/en/persons/shaun-ferns-2/) and [ResearchGate](https://www.researchgate.net/profile/Shaun-Ferns) — scholarly records and dissemination.

- [Donegal Fiddle Music and A Musical Landscape](https://donegalfiddlemusic.ie/) — digital heritage and community learning, developed with cultural specialists and community contributors. The [TG4 2024 award announcement](https://www.tg4.ie/en/information/press/press-releases/2024-2/limerick-accordion-player-derek-hickey-to-be-awarded-highest-accolade-in-traditional-irish-music/) recognises Cairdeas na bhFidiléirí and explicitly refers to its digital resources.
- [SafeTRAD](https://safetrad.com/) — research-informed digital education and knowledge exchange, with educational and digital design distinguished from the [underlying research](https://safetrad.com/about/).

These connected projects are maintained separately. Project SPADE and doctoral research are distinct research activities.

## Historical teaching materials

This repository previously supported CDM Online. The academic portfolio is now its primary purpose, but historical public resources are retained to preserve continuity.

| Location | Contents |
| --- | --- |
| [legacy/resources/](legacy/resources/) | Earlier HTML resource pages for active learning, digital media, development tools and academic writing |
| [Twine/](Twine/) | Interactive narrative examples and supporting images |
| [present/](present/) | Dependency-free historical slide presentation |
| [randoms/](randoms/) | Modernised historical randomiser examples |
| Root-level historical JavaScript files | Original script endpoints, retained because older teaching websites may embed them |
| Root-level historical HTML filenames | Lightweight redirects to the relocated resource pages, preserving existing bookmarks and links |

See [legacy/README.md](legacy/README.md) for the preservation and compatibility approach. Historical resources may contain outdated external links and should not be assumed to be actively maintained. The original WordPress exports are being preserved separately in a private archive; they are not published in this repository.

## Maintenance

- Keep the homepage concise and organise content under the four academic areas.
- Use the existing green, ivory and brass design, shared stylesheet and navigation. Use feature panels selectively.
- Present work in development as such; distinguish research outputs from educational prototypes and cultural heritage practice.
- Distinguish personal educational and digital design contributions from specialist research, collective organisational recognition and independently established educational outcomes. Link to primary project and award sources when making factual claims.
- Maintain the bibliography separately from selected thematic-page publications. Retain provisional labels for unresolved metadata, distinguish publication types and preserve editorial scope. Do not publish private reconciliation notes or profile-management records.
- Keep publication metadata consistent with the relevant scholarly record. Curate the public portfolio rather than reproducing every bibliographic entry.
- Do not add private research protocols, student records, raw WordPress exports or confidential institutional materials to this public repository.
- Preserve established public URLs when reorganising resources. Check internal links, section anchors and desktop/mobile rendering after changes.

## Local preview

Run a simple static server from the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. Separate project sites and external resources are accessed through their published URLs; they are not part of this repository.

Deployment is through GitHub Pages from the existing repository configuration. No deployment configuration has been changed in this reorganisation.

### Historical presentation security

The `present/` directory now uses a small dependency-free slide viewer. The original Twine story passages and branches are preserved through a minimal local reader. Nine historical randomiser endpoints remain available; the two 2018 blog examples now use fictional sample entries. See [security and maintenance notes](SECURITY.md).
