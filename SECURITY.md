# Security and maintenance

## Scope

The academic portfolio is a static GitHub Pages site. The principal pages do not require npm or a server-side application. Historical teaching resources are maintained on a best-effort basis, not as production software frameworks.

## December 2026 remediation

- Removed obsolete npm manifests and build tooling associated with Dependabot alert 161 in the preceding commit.
- Replaced Reveal.js 3.9.2, Highlight.js 9.18.0 and bundled Markdown/parser plugins with a minimal local slide reader. Removed the obsolete framework, demonstrations, test infrastructure and server plugins from the current branch.
- Replaced two embedded Harlowe 2.0.1 runtimes with a dependency-free story reader retaining 6 linear and 12 non-linear passages, branch links, counter, back and restart. Original Twine exports remain in Git history; the new readers are not editable Twine exports.
- Rewrote nine randomiser scripts to construct text, links and images through DOM APIs, avoiding document.write and raw HTML injection. The two 2018 blog examples now use fictional sample URLs rather than historical student identifiers. Public Git history may still contain the original identifiers; current-branch changes are not history erasure.
- Added restrictive meta content security policies to the local slide and story readers. These policies are not a site-wide HTTP header policy and do not provide frame-ancestors protection.
- Preserved principal academic pages and teaching entry URLs. External image/link availability and historical external embeds are not guaranteed. Unused upstream demo/test/plugin URLs are retired.

## Verification and limitations

Source inventory, original story passage targets and supported macros were reviewed. This is a targeted dependency and legacy-code remediation, not a penetration test or a certification of security. Real-browser behaviour, external resource availability, GitHub Pages deployment and Dependabot closure should be checked after deployment. No claim is made that historical Git revisions are free of vulnerabilities or personal information. Do not install the obsolete historical dependencies.

## Reporting

Use the repository's GitHub security reporting facilities if available. Avoid including private student information in public reports.
