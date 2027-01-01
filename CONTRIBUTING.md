# Contributing

Start with the [local setup](docs/INSTALLATION.md) and [verification checklist](docs/VERIFICATION.md). Keep changes focused and include the behavior you tested. For visual changes, attach desktop and phone screenshots without personal contact details. Note Android compatibility when proposing data changes.

Do not include private contact records, credentials, real account screenshots or media without permission. Use [private reporting](SECURITY.md) for security concerns. Confirm reuse rights before contributing third-party assets.

## From branch to pull request

1. Start from an up-to-date `main`. Create a short branch such as `docs/setup-guide` or `fix/contact-layout`.
2. Make one focused change. Update the relevant guide and any examples that rely on the old behaviour.
3. Stage only the intended files. Review `git diff --cached` and run `git diff --cached --check`. For documentation, run `python3 scripts/check_docs.py` after staging new Markdown files. For application changes, follow [Verification](docs/VERIFICATION.md).
4. Use a descriptive commit subject such as “Explain how to import the development fixture”. Open a pull request against `main` with the [template](.github/PULL_REQUEST_TEMPLATE.md). List checks you ran and anything you could not verify.

## Documentation conventions

Write the README for visitors and developers deciding where to start. Keep detailed procedures in `docs/` and link to them with relative paths. Use fictional data in examples and describe what success looks like. When renaming a heading, check links to its anchor. See [Copyright and reuse](COPYRIGHT.md) before including assets.
