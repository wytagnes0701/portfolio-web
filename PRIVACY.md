# Privacy and data flows

[Overview](README.md) · [Security contact](SECURITY.md)

The sample uses fictional project and career records alongside public profile copy and imagery. It needs no account. GitHub Pages serves files, and Google Fonts may receive browser requests including an IP address. Public files and compiled text are accessible without sign-in.

The live entry uses Firebase Authentication for email and password sign-in. Firebase handles authentication state in the browser. The application reads portfolio, education, work, channel and contact information into React state. The signed-in email appears in the footer. Sign out on shared devices.

Remote Config supplies social links. Video thumbnails, embeds and optional statistics may contact Google or YouTube. External contact links open third-party services. Never put confidential files in the public directory.

[GitHub privacy](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) · [Google privacy](https://policies.google.com/privacy)
