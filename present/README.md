# Historical teaching presentation

This directory preserves the original Intro to Digital Media presentation and browser assets from Reveal.js 3.9.2. View [the presentation](index.html) through GitHub Pages or a static web server.

## Maintenance and security

This is a historical static resource, not a maintained Reveal.js development checkout. The obsolete Node.js package manifests, lockfile, Grunt build configuration, Bower manifest and nested development workflow have been removed from the current branch to eliminate unused development dependencies, including the vulnerable node-tar dependency identified in Dependabot alert 161.

No npm installation or build is required to view the historical slides. The original HTML, stylesheets, browser scripts, fonts and license notices are retained. The original upstream documentation and development files remain available in Git history at commit `8c867ebb1984649fcf25ca4552b5c57827d81e1a`. Do not install or run the historical development tooling from that revision.

The retained browser assets are historical and have not undergone a comprehensive security review. Server-side plugins are not supported or deployed by this static site. For new presentations use a separately maintained, current presentation framework.

## Attribution

Reveal.js by Hakim El Hattab and contributors, distributed under the [MIT license](LICENSE). See the [upstream project](https://github.com/hakimel/reveal.js).
