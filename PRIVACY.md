# Privacy and data flows

[Overview](README.md) · [Security contact](SECURITY.md)

The sample uses fictional project and career records alongside public profile copy and imagery. It needs no account. GitHub Pages serves files, and Google Fonts may receive browser requests including an IP address. Public files and compiled text are accessible without sign-in.

The live site reads the public portfolio from Firebase Realtime Database without sending credentials. It keeps the result in memory and refreshes while visible. This version does not use Firebase Authentication. Visitors who used an older version on a shared device can clear site data to remove old browser state.

Only GitHub and the public YouTube channel appear in Contact. The publisher excludes private contacts, collaboration email, personal CV links and secondary exam results. Public content can be copied or cached by visitors. Video thumbnails, embeds and optional statistics may contact Google or YouTube. External contact links open third-party services. Never put confidential files in the public directory.

[GitHub privacy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) · [Google privacy](https://policies.google.com/privacy)
