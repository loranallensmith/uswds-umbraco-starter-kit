# USWDS Umbraco Site

An [Umbraco CMS](https://umbraco.com/) site built with the [U.S. Web Design System (USWDS) v3](https://designsystem.digital.gov/). Includes pre-configured document types, block components for common government website patterns, and a Sass pipeline for theme customization.

## Getting Started

### 1. Run the site

```bash
dotnet run
```

Umbraco installs automatically on first run (SQLite, unattended install). uSync imports all document types, data types, and block element types.

### 2. Log into the backoffice

Navigate to `/umbraco` and sign in with the default development credentials:

- **Email:** admin@admin.local
- **Password:** password123

> Change these credentials before deploying to any shared environment.

### 3. Customize the USWDS theme (optional)

The compiled CSS, JS, fonts, and images are already included. To customize the USWDS theme:

```bash
npm install
npx gulp compile
```

Edit `sass/_uswds-theme.scss` to override USWDS design tokens, and `sass/_uswds-theme-custom-styles.scss` for custom CSS.

## Project Structure

```
├── Views/
│   ├── homePage.cshtml              ← Home page template
│   ├── contentPage.cshtml           ← Content page template
│   ├── Shared/_Layout.cshtml        ← Master layout
│   └── Partials/
│       ├── blockgrid/Components/    ← Block Grid element renderers
│       ├── blocklist/Components/    ← Block List element renderers
│       ├── _Header.cshtml           ← Site header partial
│       ├── _Footer.cshtml           ← Site footer partial
│       └── _Banner.cshtml           ← Gov banner partial
├── sass/
│   ├── styles.scss                  ← Sass entry point
│   ├── _uswds-theme.scss            ← USWDS token overrides
│   └── _uswds-theme-custom-styles.scss ← Custom styles
├── wwwroot/assets/uswds/            ← Compiled USWDS (CSS, JS, fonts, images)
├── uSync/v17/                       ← Umbraco schema (imported on first boot)
├── umbraco/models/                  ← Generated C# models (SourceCodeManual mode)
├── docs/                            ← Component and page type documentation
├── appsettings.json                 ← Production config (uSync, BlockPreview, etc.)
└── appsettings.Development.json     ← Dev config (unattended install, debug mode)
```

## Page Types

| Type | Description |
|------|-------------|
| **Site Settings** | Global configuration: site name, logo, header/footer variants, navigation links, banner, site alert, analytics |
| **Home Page** | Landing page with a Block Grid for full-width component layouts |
| **Content Page** | Standard page with a Block Grid body, optional sidebar, breadcrumbs/alerts, and SEO fields |

## Block Components

| Component | Description | Used In |
|-----------|-------------|---------|
| **Hero** | Full-width hero banner with heading, subheading, CTA button, and background image | Block Grid |
| **Alert** | Status message with variant styles (info, warning, error, success, emergency) | Block Grid, Block List |
| **Card Group** | Responsive grid of cards | Block Grid |
| **Card** | Content card with heading, body, image, tag, link, and layout options | Inside Card Group |
| **Accordion** | Expandable/collapsible content sections (default, bordered, multiselectable) | Block Grid |
| **Process List** | Numbered step-by-step instructions | Block Grid |
| **Summary Box** | Highlighted callout box with heading and rich text body | Block Grid, Block List |
| **Button Group** | Row of action buttons with style and size options | Block Grid |
| **Prose** | Free-form rich text content block | Block Grid |
| **Breadcrumb** | Navigation breadcrumbs (auto-generated or custom links) | Block List (Navigation tab) |
| **Banner** | Official government website banner ("An official website of the United States government") | Block List (Site Settings) |
| **Site Alert** | Site-wide alert displayed above the header | Block List (Site Settings) |

See [docs/components.md](docs/components.md) for detailed property reference and [docs/page-types.md](docs/page-types.md) for page type and site settings documentation.

## Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| Umbraco.Cms | 17.2.2 | Content management system |
| uSync | 17.0.4 | Schema import/export (seeds doc types on first boot) |
| Umbraco.Community.BlockPreview | 5.0.0 | Styled block previews in the backoffice |
| @uswds/uswds | 3.13.0 | U.S. Web Design System |
| @uswds/compile | ^1.3.2 | USWDS Sass build pipeline |

## Useful Links

- [USWDS Component Library](https://designsystem.digital.gov/components/overview/)
- [Umbraco Documentation](https://docs.umbraco.com/)
- [Umbraco Block Grid Editor](https://docs.umbraco.com/umbraco-cms/fundamentals/backoffice/property-editors/built-in-umbraco-property-editors/block-editor/block-grid-editor)
