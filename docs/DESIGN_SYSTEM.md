# Stationery design system

[Overview](../README.md) · [CSS tokens](../src/index.css) · [Primitives](../src/components/ui.tsx) · [Sections](../src/components/sections.tsx)

<img src="images/mobile.png" width="270" alt="Mobile project cards and Menu button">

## Palette

| Role | Colour | Application |
| --- | --- | --- |
| Paper | `#faf8f5` | Frosted header and page |
| Desk | `#f3eee6` | Background behind the notebook |
| Ink | `#3d3d3d` | Primary text and monochrome icons |
| Gold | `#c4a882` | Primary pills and highlights |
| Navigation | `#7d8e95` | Secondary navigation |
| Techo blue and purple | `#d2e5ee` and `#a59aca` | Decorative tape and soft controls |
| Washi coral | `#e2877b` | Selected price tags |

Caveat gives small handwritten accents, Zen Kaku Gothic New sets headings and Noto Sans TC handles body text. Check mixed Chinese and English labels at narrow widths and with web fonts disabled.

## Composition

![Notebook navigation and section actions](images/overview.png)

- **Notebook** groups the greeting, calls to action and StatRow. **Polaroid** frames the profile image.
- **Card**, **Pill**, **Badge**, **Field** and **Select** provide consistent surfaces and controls. Keep visible labels and keyboard focus.
- **Tabs** select a TimelineCard. **MediaGrid** lays out MediaCard buttons. **CoverPager** handles still images and gestures.
- **ChannelCard** separates static rounded pillars from interactive price tags. The [channel example](images/youtube.png) shows both.
- **Overlay** and **TechoDialog** handle confirmations and enlarged media. Test dismissal and keyboard navigation.

[Project grid](images/projects.png) · [Detail and carousel](images/project-detail.png) · [Gallery](images/gallery.png)

Use shared tokens and existing components first. Check text contrast, zoom, touch targets and content order before merging. The screenshots document layout. Test accessibility separately.

## Reviewing a layout change

1. Compare the affected component with its desktop and mobile examples above. Use shared [theme tokens](../src/index.css) for repeated colours and spacing.
2. Check at 320 and 390 pixels with a long link, mixed Chinese and English text and enlarged browser text. Make sure the page does not scroll sideways.
3. Navigate by keyboard and verify focus remains visible. Open a gallery image, close it and check where focus lands.
4. Check contrast and reduced-motion preferences separately. Record any gaps in the pull request. The [automated checks](VERIFICATION.md) cover contact overflow at multiple widths.
