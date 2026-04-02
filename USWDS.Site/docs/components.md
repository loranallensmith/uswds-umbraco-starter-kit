# Block Component Reference

This document covers every USWDS block component available in the Umbraco backoffice. Each component maps to a [USWDS component](https://designsystem.digital.gov/components/overview/) and can be added to pages via the Block Grid or Block List editors.

---

## Layout & Navigation

### Hero

Full-width banner section with a background image, heading, subheading, and call-to-action button. Typically used as the first block on a page.

**Available in:** Block Grid (full-width only)

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Main hero heading |
| Subheading | Text | Supporting text below the heading |
| Callout Text | Text | Alternative heading text (overrides Heading when set) |
| Callout Alt Text | Text | Highlighted prefix text displayed above the callout |
| CTA Text | Text | Button label |
| CTA URL | Link | Button destination |
| Image | Media | Background image |
| Alt Text Override | Text | Custom alt text for the image |
| Caption | Text | Image caption |

**USWDS Reference:** [Hero](https://designsystem.digital.gov/components/hero/)

---

### Breadcrumb

Horizontal navigation showing the current page's position in the site hierarchy. Renders full-width above the main content area on Content Pages.

**Available in:** Block List (Content Page > Navigation tab)

| Property | Type | Description |
|----------|------|-------------|
| Auto | Toggle | When enabled, breadcrumbs are auto-generated from the page's ancestor chain |
| Custom Links | Multi URL Picker | Manual breadcrumb links (used when Auto is off) |
| Wrap | Toggle | Allow breadcrumb text to wrap to multiple lines |

**USWDS Reference:** [Breadcrumb](https://designsystem.digital.gov/components/breadcrumb/)

---

### Banner

The official U.S. government website banner ("An official website of the United States government"). Configured once in Site Settings and displayed at the top of every page.

**Available in:** Block List (Site Settings > Banner)

| Property | Type | Description |
|----------|------|-------------|
| Domain | Dropdown | `gov` or `mil` |
| Language | Dropdown | `English` or `Spanish` |
| Header Text Override | Text | Custom banner text (replaces the default) |

**USWDS Reference:** [Banner](https://designsystem.digital.gov/components/banner/)

---

### Site Alert

A site-wide alert displayed between the banner and the header. Used for critical announcements that apply to all pages. Configured in Site Settings.

**Available in:** Block List (Site Settings > Site Alert)

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Alert heading |
| Body | Rich Text | Alert body content |
| Variant | Dropdown | `info`, `warning`, `error`, `emergency` |
| Slim | Toggle | Compact display without the body text area |

**USWDS Reference:** [Site Alert](https://designsystem.digital.gov/components/site-alert/)

---

## Content Blocks

### Alert

Inline status message with contextual styling. Use for page-level notifications, warnings, or important information within the content area.

**Available in:** Block Grid, Block List (Content Page > Navigation tab)

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Alert heading |
| Body | Rich Text | Alert body content |
| Variant | Dropdown | `info`, `warning`, `error`, `success`, `emergency` |
| Slim | Toggle | Compact single-line display |
| No Icon | Toggle | Hide the variant icon |

**USWDS Reference:** [Alert](https://designsystem.digital.gov/components/alert/)

---

### Prose

Free-form rich text content block. Use for body copy, article text, or any content that needs standard typographic styling.

**Available in:** Block Grid

| Property | Type | Description |
|----------|------|-------------|
| Content | Rich Text | The prose content (supports headings, lists, links, images, etc.) |

**USWDS Reference:** [Prose](https://designsystem.digital.gov/components/prose/)

---

### Accordion

Expandable and collapsible content sections. Useful for FAQs, detailed reference material, or any content that benefits from progressive disclosure.

**Available in:** Block Grid

| Property | Type | Description |
|----------|------|-------------|
| Accordion Type | Dropdown | `Default`, `Bordered`, or `Multiselectable` |
| Items | Block List | One or more Accordion Items (see below) |

#### Accordion Item

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Section heading (displayed as the expand/collapse button) |
| Heading Level | Dropdown | HTML heading level (`h2` through `h6`) |
| Body | Rich Text | Expandable section content |
| Expanded by Default | Toggle | Show this section open on page load |

**USWDS Reference:** [Accordion](https://designsystem.digital.gov/components/accordion/)

---

### Process List

Numbered step-by-step guide. Use for application processes, onboarding flows, or any sequential instructions.

**Available in:** Block Grid

| Property | Type | Description |
|----------|------|-------------|
| Show Connectors | Toggle | Display connecting lines between steps |
| Items | Block List | One or more Process List Items (see below) |

#### Process List Item

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Step title |
| Heading Level | Dropdown | HTML heading level (`h2` through `h6`) |
| Body | Rich Text | Step description and details |

**USWDS Reference:** [Process List](https://designsystem.digital.gov/components/process-list/)

---

### Summary Box

Highlighted callout box for key takeaways, eligibility criteria, or important summaries. Draws attention to content that readers should not miss.

**Available in:** Block Grid (full-width or half-width), Block List (Sidebar)

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Box heading |
| Heading Level | Dropdown | HTML heading level (`h2` through `h6`) |
| Body | Rich Text | Box content (supports lists, bold, links, etc.) |

**USWDS Reference:** [Summary Box](https://designsystem.digital.gov/components/summary-box/)

---

## Cards & Actions

### Card Group

A responsive grid of cards. Cards are arranged in equal-width columns that stack on mobile.

**Available in:** Block Grid

| Property | Type | Description |
|----------|------|-------------|
| Cards | Block List | One or more Cards (see below) |

#### Card

| Property | Type | Description |
|----------|------|-------------|
| Heading | Text | Card title |
| Heading Level | Dropdown | HTML heading level (`h2` through `h6`) |
| Body Text | Rich Text | Card description |
| Card Layout | Dropdown | `Default`, `Flag`, `Flag Reversed`, `Header First` |
| Tag | Text | Badge label displayed above the heading |
| Footer | Text | Footer text |
| Link Text | Text | CTA button label |
| Link URL | Link | CTA button destination |
| Open in New Tab | Toggle | Open the link in a new browser tab |
| Image | Media | Card media image |
| Alt Text Override | Text | Custom alt text for the image |
| Caption | Text | Image caption |

**USWDS Reference:** [Card](https://designsystem.digital.gov/components/card/)

---

### Button Group

A row of action buttons. Use for primary and secondary CTAs, form actions, or navigation.

**Available in:** Block Grid

| Property | Type | Description |
|----------|------|-------------|
| Segmented | Toggle | Display buttons as a segmented control |
| Buttons | Block List | One or more Buttons (see below) |

#### Button

| Property | Type | Description |
|----------|------|-------------|
| Link Text | Text | Button label |
| Link URL | Link | Button destination |
| Open in New Tab | Toggle | Open in a new browser tab |
| Button Style | Dropdown | `Default`, `Outline`, `Outline Inverse`, `Secondary`, `Accent Cool`, `Accent Warm`, `Base`, `Unstyled` |
| Button Size | Dropdown | `Default`, `Big` |
| Disabled | Toggle | Render as a disabled (non-interactive) button |

**USWDS Reference:** [Button Group](https://designsystem.digital.gov/components/button-group/)

---

## Compositions

Several block components share common property groups through Umbraco compositions. If you create new element types, you can reuse these:

| Composition | Properties | Used By |
|-------------|-----------|---------|
| **Block Heading** | Heading, Heading Level | Card, Accordion Item, Process List Item, Summary Box |
| **Link Item** | Link Text, Link URL, Open in New Tab | Card, Button |
| **Media Item** | Image, Alt Text Override, Caption | Hero, Card |
