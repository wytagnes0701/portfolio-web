# Security policy

Use [private vulnerability reporting](https://github.com/wytagnes0701/portfolio-web/security/advisories/new). Include the affected revision, impact and minimal steps using fictional data. Never post credentials, private screenshots or account records in public issues.

## Maintainer response

- Treat browser bundles, public assets, client environment values and Remote Config as readable by visitors. Store privileged operations on a trusted backend.
- For exposed credentials, revoke or rotate them at their source, invalidate affected sessions and check access logs. Removing a file does not erase earlier copies.
- Coordinate changes to shared services with the Android maintainer. Retire obsolete credential-bearing configuration across clients.
- Allow unauthenticated reads only below `/publicPortfolio` and `/publicContacts`. Deny visitor writes everywhere. The publisher replaces the portfolio snapshot. Maintainers review and edit the public contact directory separately. Test denied reads independently, keep administrative credentials off Pages and review [publication](docs/DEPLOYMENT.md) before changing fields.
- Check the deployed site, review previous build artifacts and close the report after verifying remediation.
