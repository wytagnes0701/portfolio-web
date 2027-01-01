# Roadmap

[Overview](README.md) · [Changes](CHANGELOG.md)

These proposals have no committed release dates. See [current test coverage](docs/VERIFICATION.md#what-the-checks-cover) before choosing a task.

1. Add Firebase emulator tests for denied reads, denied writes and partial data failures. Coordinate fixture changes with Android maintainers.
2. Automate browser checks for project filtering, keyboard dismissal and responsive layouts beyond the existing contact checks.
3. Review colour contrast, reduced motion and screen-reader labels. Add a pause control for rotating covers.
4. Evaluate localized navigation and accessible video transcripts.

## How to evaluate proposals

For permission tests, demonstrate both allowed and denied cases against isolated data. For navigation changes, include a repeatable keyboard sequence and expected focus destination. For localization and transcripts, identify the language, affected pages and who can review the copy. Use the [feature request template](.github/ISSUE_TEMPLATE/feature_request.md) to propose a specific improvement.
