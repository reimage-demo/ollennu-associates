# Connecticut family-law website comparison

Reviewed December 6, 2026. The observations below cover each homepage and one interior page. Typeface names come from the browser’s computed styles.

| Firm | Typography | Footer and internal links | Metadata, images and structured data |
| --- | --- | --- | --- |
| Freed Marcroft | Open Sans headlines, with a regular hero and bold section headings. Roboto navigation. | The footer links directly to divorce, alimony, custody, child support, post-judgment matters, mediation and the team. Resources include separate divorce and parenting FAQs. | Page-specific titles, descriptions, canonicals, Open Graph and Twitter card tags. The JSON-LD includes LegalService, offers and services, people and breadcrumbs. The divorce FAQ declares FAQPage. Examples of image labels include attorney names and article titles. |
| Halloran Sage | The headline uses the custom family playfair_regular. The sampled services page uses proxima_regular for explanatory text. | The footer helps visitors reach people, services, locations, contact, privacy and disclaimer pages. Its service directory links to a family-law practice page. | Canonical, social previews, Organization, WebSite, WebPage and BreadcrumbList. The homepage returned several repeated Open Graph properties. The sampled homepage had no nonempty image alt text in the rendered image elements inspected. |
| Connecticut Mediation Center | Vidaloka for the hero and selected display text. Open Sans for section headings and FAQ-page body text. | The footer emphasizes named office locations, directions, phone and policies. The resource menu links to FAQs, legal terms and videos. | Canonical, description, Open Graph and Twitter metadata. The schema describes the practice, address and location. The sampled FAQ had visible questions. Its JSON-LD did not declare FAQPage. Several images had a short brand label. |

### Pages examined

- Freed Marcroft. [Homepage](https://freedmarcroft.com/) and [Connecticut divorce FAQ](https://freedmarcroft.com/faq-connecticut-divorce/).
- Halloran Sage. [Homepage](https://halloransage.com/) and [services directory with the family-law selection](https://halloransage.com/services/?id=6389#top).
- Connecticut Mediation Center. [Homepage](https://www.ctmediationcenter.com/) and [frequently asked questions](https://www.ctmediationcenter.com/frequently-asked-questions-2/).

### Applied to Ollennu

The shared footer and services page now lead directly to guides on divorce mediation, child custody and parenting plans, and child support and alimony. Each guide connects to the attorney, consultation form and family-law FAQs. The footer identifies the verified Portland office. The service guides use original examples of questions a client can bring to a consultation.

The heading hierarchy uses the firm's existing Mulish family with greater weight for practice names and guide sections. Social preview descriptions and structured page names use the individual page's content. The attorney portrait has a descriptive text alternative, and social preview images have their own image descriptions. The decorative courthouse background remains a CSS image.

The publisher generates LegalService, Person, Service, breadcrumb and FAQ data from the appropriate pages. The FAQ question and answer text comes directly from the visible disclosures. The demo retains its noindex directive.
