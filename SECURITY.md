# Security policy

Use [private vulnerability reporting](https://github.com/wytagnes0701/portfolio-web/security/advisories/new). Include the affected revision, impact and minimal steps using fictional data. Never post credentials, private screenshots or account records in public issues.

## What to report privately

Report unintended access to private records, exposed credentials, unauthorized writes or sensitive content in old commits and build artifacts. Provide a path or revision and describe what you observed. Stop before accessing additional records. Use fictional examples for reproduction.

## Before publishing

- Review the staged diff, screenshots and generated files for personal information. Keep local settings in `.env.local`. Check each environment filename with `git check-ignore` before staging.
- Verify database permissions separately from [browser tests](docs/VERIFICATION.md#what-the-checks-cover). A successful browser test cannot establish that other paths are private.
- Keep credential rotation records and private service identifiers outside public issues and release notes.

## Maintainer response

- Treat browser bundles, public assets, client environment values and Remote Config as readable by visitors. Store privileged operations on a trusted backend.
- For exposed credentials, revoke or rotate them at their source, invalidate affected sessions and check access logs. Removing a file does not erase earlier copies.
- Coordinate changes to shared services with the Android maintainer. Retire obsolete credential-bearing configuration across clients.
- Allow unauthenticated reads only below `/publicPortfolio` and `/publicContacts`. Deny visitor writes everywhere. The publisher replaces the portfolio snapshot. Maintainers review and edit the public contact directory separately. Test denied reads independently, keep administrative credentials off Pages and review [publication](docs/DEPLOYMENT.md) before changing fields.
- Check the deployed site, review previous build artifacts and close the report after verifying remediation.

For a historical exposure, confirm that the affected key and any credentials it protected are retired across all clients. Review retained releases and logs before deciding whether to coordinate a history rewrite. Follow [GitHub’s sensitive data removal guide](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
