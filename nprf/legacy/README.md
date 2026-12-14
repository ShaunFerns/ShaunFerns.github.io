# Historical teaching resources

These materials predate the current academic portfolio. The resource pages have been grouped in `resources/` without rewriting their educational content. Old root HTML URLs redirect to their new locations; the current teaching resources page links directly to the relocated pages.

## Resource index

- [Active learning](resources/activeLearning.html)
- [App development](resources/appDev.html)
- [Coding tools](resources/codingTools.html)
- [Game development](resources/gameDevelopment.html)
- [Gamification](resources/gamification.html)
- [Marketing](resources/marketing.html)
- [Development tools](resources/mdev1.html)
- [Twine examples](resources/twine.html)
- [Academic writing](resources/writing.html)

The Twine examples, presentation framework and randomiser scripts remain at their established public paths. JavaScript files are retained in place rather than replaced by HTML redirects or asynchronous script loaders, which could break embedded historical activities. The Twine index's relative image and example paths were adjusted for its new location.

Historical external links have not been comprehensively checked. Raw WordPress exports and any material requiring permission review belong in the separate private preservation archive, not this public website.

The historical presentation remains available at its original URL. Obsolete package manifests and build tooling have been removed; see [presentation maintenance notes](../present/README.md).

## December 2026 security maintenance

The presentation and Twine examples now use minimal local readers without historical third-party runtimes. Nine randomiser endpoints use DOM construction rather than document.write; the two historical student blog examples retain the random selection mechanism with fictional sample URLs. Original student-link data may still exist in public Git history; removal from the current branch does not erase historical commits. See [SECURITY.md](../SECURITY.md).
