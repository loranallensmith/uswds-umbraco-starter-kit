# Page Types & Site Settings

This document covers the page types and global configuration available in the Umbraco backoffice.

---

## Site Settings

The root node of the content tree. Contains global configuration that applies to every page on the site. There is exactly one Site Settings node.

**Backoffice location:** Content tree root

| Property | Type | Tab | Description |
|----------|------|-----|-------------|
| Site Name | Text | Site | Displayed in the header and used as the fallback page title |
| Site Logo | Media | Site | Logo image for the header |
| Header Variant | Dropdown | Site | `Basic` or `Extended` ([USWDS Header](https://designsystem.digital.gov/components/header/)) |
| Footer Variant | Dropdown | Site | `Big`, `Medium`, `Slim`, or `Identifier` ([USWDS Footer](https://designsystem.digital.gov/components/footer/)) |
| Primary Nav Links | Multi URL Picker | Navigation | Main navigation links in the header |
| Footer Nav Links | Multi URL Picker | Navigation | Footer column navigation links |
| Footer Secondary Links | Multi URL Picker | Navigation | Footer bottom-row links (e.g., USA.gov, accessibility) |
| Footer Address | Textarea | Navigation | Physical address displayed in the footer |
| Banner | Block List | Banner | Government website banner configuration (see [Banner component](components.md#banner)) |
| Site Alert | Block List | Alert | Site-wide alert displayed below the banner (see [Site Alert component](components.md#site-alert)) |
| Analytics Script | Textarea | Advanced | Raw HTML/JS injected before `</body>` (e.g., DAP, Google Analytics) |

---

## Home Page

The site's landing page. Supports a full Block Grid layout for composing hero sections, card groups, and other full-width components.

**Backoffice location:** Content tree > Home (child of Site Settings)

### Content Tab

| Property | Type | Description |
|----------|------|-------------|
| Page Blocks | Block Grid | The main content area. Add Hero, Alert, Card Group, Prose, Accordion, Process List, Summary Box, and Button Group blocks. |

### SEO Tab

See [SEO Composition](#seo-composition) below.

---

## Content Page

Standard interior page with a page header, main content area, optional navigation (breadcrumbs/alerts), and optional sidebar. Content Pages can be nested under the Home Page to build a multi-level site structure.

**Backoffice location:** Content tree > Home > (child pages)

### Content Tab

| Property | Type | Description |
|----------|------|-------------|
| Page Blocks | Block Grid | Main content area. Same block types as the Home Page. |

### Page Header Tab

See [Page Header Composition](#page-header-composition) below.

### Navigation Tab

| Property | Type | Description |
|----------|------|-------------|
| Page Top Blocks | Block List | Breadcrumbs and alerts that render full-width between the page header and the main content. Accepts Breadcrumb and Alert blocks. |

### Sidebar Tab

| Property | Type | Description |
|----------|------|-------------|
| Sidebar Blocks | Block List | Content displayed in a sidebar column alongside the main content. Accepts Summary Box blocks. When empty, the main content fills the full width. |

### SEO Tab

See [SEO Composition](#seo-composition) below.

### Settings Tab

| Property | Type | Description |
|----------|------|-------------|
| Hide From Navigation | Toggle | Exclude this page from auto-generated navigation lists |

---

## Content Page Layout Behavior

The Content Page template renders in three sections:

1. **Page header** — edge-to-edge. Shows a dark section with the title and intro, or a hero banner if a header image is set.
2. **Navigation** — contained. Breadcrumbs and alerts from the Navigation tab, spanning the full container width.
3. **Main + Sidebar** — contained. An 8/4 column split when sidebar blocks exist; full-width when the sidebar is empty.

---

## Compositions

Compositions are reusable property groups shared across multiple page types. You do not interact with them directly in the content tree — their properties appear as tabs on the page types that use them.

### SEO Composition

Added to: **Home Page**, **Content Page**

| Property | Type | Description |
|----------|------|-------------|
| SEO Title | Text | Custom title for search engines and the browser tab (falls back to Page Title) |
| SEO Description | Textarea | Meta description for search engine results |
| No Index | Toggle | Add `noindex, nofollow` to prevent search engine indexing |
| Open Graph Image | Media | Image used when the page is shared on social media |

### Page Header Composition

Added to: **Content Page**

| Property | Type | Description |
|----------|------|-------------|
| Page Title | Text | The main heading displayed at the top of the page |
| Page Introduction | Textarea | Subtitle or introductory text below the title |
| Header Image | Media | When set, the page header renders as a hero banner with this background image |

### Block Heading Composition

Added to: **Card**, **Accordion Item**, **Process List Item**, **Summary Box**

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Block heading text |
| Heading Level | Dropdown | HTML heading level (`h2` through `h6`) for semantic structure |

### Link Item Composition

Added to: **Card**, **Button**

| Property | Type | Description |
|----------|------|-------------|
| Link Text | Text | Clickable text or button label |
| Link URL | Link | Destination URL |
| Open in New Tab | Toggle | Open in a new browser tab (`target="_blank"`) |

### Media Item Composition

Added to: **Hero**, **Card**

| Property | Type | Description |
|----------|------|-------------|
| Image | Media | Image picked from the media library |
| Alt Text Override | Text | Custom alt text (overrides the media item's default) |
| Caption | Text | Image caption displayed below the image |
