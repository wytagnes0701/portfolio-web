# From mobile portfolio to web notebook

[Overview](../README.md) · [Design system](DESIGN_SYSTEM.md)

Agnes Wong’s portfolio brings together Android applications, interactive installations, 3D work and Japan travel videos. The Android client provided the original project order, skill icons and media names. The website adds desktop navigation, a mobile menu and shareable case study URLs.

The homepage shows selected work. The project browser exposes the complete published collection. Career tabs group related roles so visitors can review a particular industry without reading the full timeline.

## What carried over from Android

A project’s numeric ID identifies its [detail route](../ARCHITECTURE.md#route-map). Its position in the collection controls display order. Moving a project therefore leaves shared links intact. A resource name such as `portfolio_1_cover` maps to a bundled file through the [image catalog](../src/data/portfolio-images.ts).

## What changed on the web

The [web client](../src/data/PortfolioContext.tsx) reads a reviewed public snapshot and an independent directory. Visitors can open a case study directly without signing in. The [publication guide](DEPLOYMENT.md) explains how edits reach the site.

## Sharing artwork

The [sharing image](images/social-preview.png) shows the live project browser at 1280 × 640. When refreshing documentation, use published pages and keep contact details out of screenshots.
