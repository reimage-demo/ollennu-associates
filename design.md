DESIGN.MD

Sytem Design— Reusable website build prompt
Build mode: [Public website only | Public website with an admin portal]
Start in the project folder I give you. Follow the public website rules in both modes. Apply the admin portal rules only when I select Public website with an admin portal. Use these defaults unless I explicitly request a different stack or layout.
Public website — both modes
Build the public website with HTML, CSS, and JavaScript. Put index.html, the main public pages, and shared CSS and JavaScript directly in the project root. Put images and other public assets in assets/. If there are many articles or secondary pages, group them under pages/ using descriptive filenames.
I should be able to open the project folder, find the homepage, edit it, and preview it immediately. Keep editable public pages out of src/, dist/, build/, and nested application folders. If the host requires a build directory, generate it from the editable source when publishing and exclude it from source control. Provide a preview command that runs from the root.
For a redesign, inventory the existing public URLs before editing. Preserve them wherever possible. An editable file such as contact.html can still publish at /contact-us/. Handle that mapping during publishing, and keep internal links, canonical tags, and the sitemap consistent with the published URLs. If a URL must change, add a permanent redirect to the corresponding new page. If the host cannot issue HTTP redirects, document and test its supported fallback.
For Public website only, stop here except for the applicable verification steps below. Add a backend only when a requested feature needs one. A public form by itself does not require an admin portal.
Admin portal — when selected
Use two frontends and one shared backend. Keep the public website at the root. Build the staff portal as a separate React application using JavaScript with JSX and Vite. Write the shared Convex backend in TypeScript.
For a new project, use this structure:
project/
  index.html
  styles.css
  script.js
  assets/
  pages/                  # Optional secondary public pages
  convex/                 # Shared backend source
    schema.ts
  admin-portal/           # Staff application
    index.html
    package.json
    src/
      main.jsx
      App.jsx
      components/
  package.json            # Preview, development, and build commands
Backend ownership and storage. For a new combined project, put one convex/ directory at the root, alongside admin-portal/. If an existing repository already owns the backend, keep it there and connect both frontends to its deployment. Store schemas and backend functions in convex/, business records in the deployed Convex database, and uploaded files in Convex file storage. Associate each upload with its record. Reserve the public assets/ folder for files intended for all visitors.
Public website → Convex. Use a shared JavaScript client configured with the environment’s public Convex URL. Give each public feature a narrowly scoped query or mutation. Validate submissions on the server, return a record identifier when appropriate, and show success after the backend confirms the operation. Preserve user input after recoverable errors and make retries safe against duplicate records.
Convex → admin portal. Connect the React portal to the same deployment using ConvexReactClient and the project’s authentication provider. Staff sign in and see the records relevant to their work. Use reactive queries where new submissions or changes should appear automatically. Enforce authorization inside every backend function that reads private data, retrieves private attachments, or changes records. Keep deployment keys and service credentials in the deployment environment.
Admin portal → public website. When staff manage public content, save their changes through authorized mutations. Give the public website a separate query that returns only published records and customer-facing fields. Keep drafts, internal notes, and private user data restricted to authorized staff.
Portal design. Build navigation around the tasks I request. Use the business’s existing brand, readable tables or lists, clear record details, and obvious primary actions. Include search, filters, status changes, and editing where they support the workflow. Make the portal usable on desktop and mobile, with labeled controls, keyboard focus, and clear loading, empty, error, and saved states.
Deployment and verification
For either mode, verify that the public site previews from the root and that published URLs work when opened directly. Document the preview, build, and deployment commands.
For portal projects, build and publish the public site and staff portal independently. Use separate development and production Convex environments. In each environment, point both frontends to the same backend. Deploy compatible backend changes before publishing frontends that depend on them.
Test the actual workflow requested. For a public submission, create a labeled test record through the public UI, find that exact identifier in the signed-in portal, open any test attachment, and verify that a permitted staff update persists after reload. For publishing workflows, verify that a draft stays private and that publishing makes the intended fields visible on the public site. Confirm that signed-out visitors cannot access staff data or actions. Use development for routine testing and production when I request a live check. Report what you verified and where.

Reusable prompt — Homepage design language
Design a homepage that makes three things clear at a glance: what the business offers, what visitors can do next, and where to find it. Use the business’s own logo, typography, colors, and photography. Carry the same spacing, alignment, and button styles from the header through the rest of the page.
Header and navigation. Build a compact, sticky header with a solid background and a subtle bottom divider. On desktop, place the logo at the left content gutter and center the primary navigation on the midpoint of the page. Use three grid columns with equal-width outer columns so the logo’s width cannot push the links off-center. Keep the right side open unless there’s a requested action that belongs there. Link the logo to the homepage, preserve its proportions, and size it by its visible artwork. On mobile, keep the logo on the left and a three-line menu button on the right. Give both comfortable tap targets.
Hero. Center the copy in a generous, full-width section. Write a short, specific headline that says what the business does or what the customer can accomplish. Aim for one or two balanced lines. Follow it with one plain-language sentence that helps the visitor take the next step. Skip introductory badges, generic welcome copy, and long paragraphs. If the hero uses photography or illustration, compose it around the copy and keep the center clear enough to read at every screen size.
Primary and secondary buttons. Place the main action first and give it a solid fill. If there’s a useful second action, give it a transparent or surface-colored fill with a visible outline. Use pill-shaped corners, equal heights, readable medium-to-bold text, and enough horizontal padding for the labels to breathe. Use specific labels such as Book an appointment, Browse services, or View pricing. Center the buttons together beneath the copy. Keep them side by side when they fit and stack them on narrow screens when the labels need room. Use a color change on hover and a visible keyboard-focus indicator. For a location-based business, a short location line can sit quietly beneath the buttons.
Visit and contact section. When customers visit a physical location, place the practical details immediately after the hero in one wide, softly rounded panel. Use a subtle tint from the site’s own palette, generous interior padding, and a comfortable gap between columns. On desktop, give the left column slightly more room. Start it with a short heading such as Visit us, followed by the street address, city and state, and relevant contact details. Add a directions or contact link when it serves a distinct purpose. In the right column, label the opening hours clearly, align the days on the left and the times on the right, and use subtle row separators so visitors can scan straight across. On mobile, stack the contact details above the hours and keep both left-aligned. Let addresses and email addresses wrap naturally.
Spacing and link styling. Align the visit panel and subsequent sections to a consistent content width with balanced side gutters. Give the headline, supporting sentence, buttons, and optional location line distinct vertical spacing. Keep practical details readable without turning every item into a button. Addresses, email addresses, hero locations, and visit links should follow the site’s established accessible link styling. This layout does not require persistent underlines on those elements.
Verify the layout. Check a 320px phone, a typical phone, a tablet, and a wide desktop. Confirm the desktop navigation is centered against the page, the logo remains legible, the hero reads naturally, and both button labels fit. On mobile, check that a visitor can identify the primary action immediately and find the address and today’s hours without opening the menu.

Shared Full-Screen Mobile Menu
Implement one shared, reusable full-screen mobile menu component across every public-facing page of the website. Preserve each website’s existing navigation labels, order, destinations, functionality, and customer actions.
This is a universal design and functionality standard. Adapt the implementation to each website’s existing branding, typography, color palette, theme, and business requirements without compromising the layout, spacing, accessibility, or interaction standards defined below.
1. Layout and Visual Hierarchy
The open mobile menu has four distinct alignments:
* Header: Small business logo in the top-left corner and the X close button in the top-right corner.
* Navigation: A wide, left-aligned list with a thin horizontal divider below every navigation row, including the final row.
* Customer actions: The primary CTA and social media icons centered horizontally beneath the navigation list.
* Developer attribution: A subtle horizontal separation line followed by the centered "POWERED BY REIMAGE" attribution in a dedicated footer row anchored just above the bottom edge of the open menu.
Leave the space above the first navigation link clear. The first visible divider must appear beneath the first navigation link, never above it.
2. Open Menu Appearance
Surface and Branding
* Fill the entire visible viewport using the website’s solid navigation background color.
* Cover all underlying elements, including sticky headers, shopping carts, floating buttons, and other fixed-position controls.
* Use the website’s existing font family, brand colors, logo, and keyboard focus accent.
* Respect the website’s active theme, including light and dark modes where applicable.
* Maintain sufficient contrast between the background, navigation labels, CTA, social icons, and developer attribution.
* Keep the surface flat and minimal, without gradients, shadows, decorative labels, unnecessary headings, or additional visual elements beyond those specified in this standard.
* Do not introduce new brand colors or modify existing logo artwork.
Logo and Close Button
* Use the same small logo size and left inset as the closed mobile header.
* Preserve the logo’s original aspect ratio and proportions.
* Keep the logo anchored in the top-left corner regardless of viewport height.
* Immediately before opening the menu, measure the hamburger button’s bounding rectangle using getBoundingClientRect().
* Position the center of the X close button at the exact viewport coordinates previously occupied by the center of the hamburger button.
* Draw the X using two diagonal strokes on a transparent button.
* Provide an accessible name and a minimum tap target of 44 × 44 CSS pixels.
* Only the two strokes of the X are visible. Keep the full 44 × 44px or larger button transparent in every state, including initial focus when the menu opens, hover, press, touch activation, and keyboard focus. Remove any surrounding square, circle, ring, border, outline, fill, shadow, or native tap-highlight box from this control.
* For keyboard focus, visibly thicken both X strokes and use the existing focus accent with sufficient contrast against the menu. Keep the strokes centered and the hit area stable. Scope this treatment to the close button so other controls retain their focus indicators.
Content Placement
Keep the logo and X in their own independent top row.
Below the header, treat the navigation list, primary CTA, and social media icons as one unified content group.
* On every open, start the navigation scroll area at scrollTop = 0. Measure the first tappable row’s top edge from the top of the visible menu viewport. Use CSS pixels for both measurements.
* Use these viewport-height → first-row-top pairs: 667px → 60px, 750px → 99px, 812px → 140px, 844px → 163px, and 932px → 230px. Interpolate linearly between adjacent pairs. Below 667px use 60px; above 932px use 230px. At every height, the bottom edge of the logo-and-close-button row, including top safe-area clearance, is the minimum permitted start. Apply the resulting offset once, measured from the viewport top.
* Use viewport height and header clearance as the only inputs to the first-row position. Preserve the first link’s actual label and order. Adding or removing links, a CTA, or social icons must leave that first row at the same starting height. Longer content scrolls within the middle row.
* Keep the navigation, CTA, and social icons in normal document flow.
* Ensure the CTA and social icons follow the navigation list rather than being independently positioned at the bottom of the viewport.
* Reserve a bottom row for the divider and developer attribution. Its position is independent of the number of links and the presence of a CTA or social icons.
* Maintain intentional visual spacing on both short and tall mobile devices.
* Give the middle content group its own vertical scroll area. Keep the header and attribution footer visible while that group scrolls.
3. Navigation Rows
* Use equal horizontal outer gutters of approximately 6% of the viewport width, equivalent to roughly 24px on a 390px-wide phone.
* Align every navigation label to the same left edge.
* Use the website’s existing font family at a readable semibold weight.
* Target a font size of approximately 20–22 CSS pixels on standard mobile devices.
* Make the entire navigation row tappable, not just the text.
* Target a row height of approximately 56–60px.
* Vertically center each navigation label within its row.
* Allow longer labels to wrap naturally and their rows to expand when necessary.
* Preserve all existing navigation destinations and functionality.
* Do not introduce chevrons, arrows, decorative icons, or individual background tiles unless they are functionally necessary for existing navigation behavior.
Divider Placement
* Draw one subtle, 1px horizontal divider along the bottom of every navigation row, including the final row.
* Each divider must span the full width of the navigation list between its outer gutters.
* Use a divider color that complements the active background and maintains appropriate visibility.
* Do not place a divider above the first navigation row.
* Do not place a divider along the bottom edge of the menu header.
* Keep divider positioning and dimensions consistent across interaction states.
Link Hover and Interaction States
Keep regular navigation labels free of underlines at rest.
On hover-capable devices, underline only the hovered navigation label using:
* text-underline-offset: 0.2em
* text-decoration-thickness: 1px
* text-decoration-skip-ink: auto
The row divider must remain unchanged during hover. Avoid layout shifts, unwanted background changes, or persistent hover effects on touch devices.
Provide a separate, accessible keyboard focus indicator.
4. Primary Call to Action
Identify the website’s primary customer action and display it once within the open menu, centered horizontally beneath the final navigation divider.
Depending on the business, this may include actions such as:
* Book an Appointment
* Book Your Cut
* Reserve Your Car
* Order Online
* Get a Quote
* Shop Now
* Schedule a Consultation
These are examples only. Preserve the website’s actual CTA label, destination, and functionality. Do not rename or invent a primary CTA.
CTA Appearance
* Use a fully rounded, text-only pill with a solid, contrasting background fill.
* Use the website’s existing primary action colors while maintaining accessible contrast.
* Position the CTA approximately 32–44px below the final navigation divider on a standard portrait phone.
* Match RentMeCT’s responsive divider-to-pill gap: clamp(16px, 4.5dvh, 40px), measured from the bottom of the last navigation row to the top of the pill. At 844px viewport height this is approximately 38px.
* Size the pill according to its label rather than stretching it across the entire menu width.
Apply the following sizing principles:
* width: fit-content
* max-width: 100%
* box-sizing: border-box
* border-radius: 999px
* Minimum tap target height of 44px.
* Comfortable horizontal padding.
* The same font family and weight as the navigation labels.
Center the visible lettering both horizontally and vertically inside the pill. Inspect the rendered button to ensure the visual space above and below the lettering appears balanced, accounting for the font’s actual metrics.
CTA Interaction States
* Keep the CTA label free of underlines in every interaction state.
* On hover or press, subtly darken or lighten the background fill while preserving contrast and dimensions.
* Do not introduce unnecessary animations, scaling, shadows, or layout shifts.
* Provide a separate keyboard focus indicator.
If the website has no clearly established primary customer action, omit the CTA and its reserved spacing entirely.
5. Social Media Icons Inside the Menu
Display verified official business social media profiles beneath the primary CTA.
* Center all social icons horizontally as one unified group.
* Match RentMeCT’s responsive CTA-to-social gap: clamp(12px, 2.8dvh, 24px), measured from the bottom of the pill to the top of the social tap targets. At 844px viewport height this is approximately 24px. Center the CTA and social group independently on the viewport midpoint.
* If no CTA exists, position the social group beneath the final navigation row.
* Keep the social icons visually connected to the navigation content, including on taller screens.
* Do not anchor social icons independently to the bottom of the viewport.
Use the following dimensions:
* Only inside the open full-screen mobile menu, render social icon artwork at 25.6 × 25.6 CSS pixels (20% smaller than the original 32px menu artwork). Scope this rule to the open menu and center each SVG or image inside its existing tap target.
* Individual tap targets: minimum 48 × 48px.
* Spacing between tap targets: approximately 8px.
Use consistent, recognizable social media artwork that complements the website’s active theme and maintains sufficient contrast.
If no verified social media profiles exist, omit the social group and all associated spacing.
6. Developer Attribution — Powered by REIMAGE
Include a consistent developer attribution within the open full-screen mobile menu across every applicable public-facing page.
The attribution must read exactly:
POWERED BY REIMAGE
Both portions must be fully capitalized.
Separation Line
* Place one subtle, 1px horizontal separation line directly above the developer attribution.
* Position the separation line beneath the social media group or beneath the last available customer-facing menu element if social icons or the CTA are absent.
* Use approximately 8% horizontal outer gutters, making the separation line slightly narrower than the navigation row dividers.
* Center the separation line horizontally.
* Reuse the website’s existing navigation divider color or an equivalent theme-compatible border color.
* Maintain a clean visual separation between the customer-facing menu content and the developer attribution.
* Target 32–48px of clearance between the final customer action and the divider on standard portrait devices. With a short menu, leave surplus space below the actions so the first navigation row and attribution footer both retain their specified positions.
* Reduce this spacing naturally when viewport height is limited.
Attribution Typography and Styling
* Center the entire "POWERED BY REIMAGE" text horizontally beneath the separation line.
* Use the website’s existing font family.
* Target a font size of approximately 14–16 CSS pixels.
* Use a regular font weight of approximately 400 for "POWERED BY."
* Use a bold font weight of approximately 700 for "REIMAGE."
* Display "POWERED BY" using the website’s existing secondary or muted text color while maintaining accessible contrast.
* Display "REIMAGE" using the website’s primary navigation text color.
* Maintain approximately 16–20px of spacing between the separation line and the visible attribution text.
* Keep both portions on the same line under normal mobile viewport conditions.
* Do not introduce the Reimage logo, icons, decorative graphics, additional branding colors, or the words "Business Solutions."
* Do not add a background container, pill, border around the text, shadow, or gradient.
The attribution must remain visually subordinate to the navigation labels, primary CTA, and business branding.
Hyperlink and Interaction
Hyperlink only the word "REIMAGE" to:
https://reimagebs.com
* Use a standard semantic anchor element.
* Open the destination in a new browser tab using target="_blank" and rel="noopener noreferrer".
* Keep "POWERED BY" as non-interactive text.
* Keep the REIMAGE hyperlink free of underlines at rest.
* On hover-capable devices, apply a subtle underline to "REIMAGE" only, consistent with the navigation link interaction standard.
* Provide an accessible keyboard focus indicator using the website’s existing focus accent.
* Provide an accessible tap target without unnecessarily increasing the visible text size.
* Include the hyperlink in the menu’s logical keyboard focus order and focus trap.
* Do not introduce layout shifts or unwanted background changes during interaction.
Responsive Positioning and Theme Compatibility
* Use the same three-row layout on every site and page: header, scrollable customer content, and attribution footer. Size the open menu to the visible viewport (100dvh with a fallback). A grid with rows auto minmax(0, 1fr) auto or an equivalent flex layout works. Give the middle row min-height: 0 and overflow-y: auto.
* Place the separation line and attribution together in the footer, outside the scrolling row. Center the 44px-high REIMAGE tap target vertically around its visible text. Leave max(12px, env(safe-area-inset-bottom, 0px)) between the bottom of that target and the bottom edge of the open menu. Apply this inset once. Use the same target height and inset on every site so equal viewports produce the same vertical placement.
* Keep the footer visible from the moment the menu opens, including on short screens and in landscape. Reserve space for it in the layout so every customer action can scroll fully into view above the divider. Changing the menu length, rotating the device, or expanding and collapsing browser controls must preserve the bottom alignment.
* Automatically adapt the text color, separation line color, typography, and interaction states to the website’s existing branding and active theme.
* Support both light and dark modes without hardcoding black, white, gray, or Reimage-specific brand colors.
* Reuse existing CSS variables and design tokens wherever possible.
* Display the attribution exactly once within the open mobile menu.
* Do not add this attribution to the closed mobile header, desktop header, or unrelated website sections.
7. Closed Mobile Header
Use a solid, sticky mobile header that remains accessible during scrolling.
The header must follow this horizontal arrangement:
Business Logo — Available Space — Social Media Icons — Hamburger
* Position the business logo on the left.
* Place verified social media icons immediately to the left of the hamburger button.
* Keep the hamburger as the rightmost control.
* Use exactly three evenly spaced horizontal strokes for the hamburger artwork.
* Vertically center all header controls within a single row.
* Match RentMeCT’s closed mobile header: inset the logo’s left edge and the hamburger tap target’s right edge by 20 CSS pixels. At viewport widths of 370px or less, use 6px. Increase either inset when that side’s safe area requires it. Carry the same logo inset into the open menu.
* Use a 78px-wide logo box with proportional artwork and a 46 × 46px hamburger target. Place the final social tap target directly against the hamburger target (0px gap between target boxes). Keep the primary CTA inside the open menu; the closed mobile header ends with the hamburger.
* Maintain appropriate tap target dimensions without overcrowding the header.
* Ensure the header remains functional and visually consistent during scrolling.
* Respect the website’s existing branding and active theme.
If no verified social media profiles exist, remove the icons and their associated spacing without affecting the hamburger’s alignment.
8. Desktop Header
Use RentMeCT as the desktop placement reference on every public-facing page, including interior, policy, and landing pages.
* Give the header a centered content width of up to 1240 CSS pixels and at least 20px of padding on each side. The distance from either viewport edge to its nearest content edge is max(20px, calc((100vw - 1240px) / 2)). Apply this inset once. At 1440px wide the inset is 100px; at 1280px wide it is 20px.
* Place the business logo at the left content edge. RentMeCT uses a 112px-wide logo box with a 48px maximum artwork height in a desktop header with a 72px minimum height. Preserve the business logo’s aspect ratio and vertically center it in its row.
* Place the navigation links in their own centered group. Its midpoint must coincide with the viewport midpoint, regardless of the widths of the logo and right-side controls. Use three grid columns (1fr auto 1fr) or an equivalent layout. At 1440px wide the navigation group is centered at x = 720px.
* Always provide one rightmost desktop CTA. Use the site’s established hero or primary customer action, including its actual label, destination, and behavior. If the page has a designated action such as View Cart on a menu page, use that action in the same slot. If a page has no CTA of its own, reuse the site-wide primary action.
* Align the CTA pill’s right edge with the right content edge. At 1440px wide it ends at x = 1340px. Use a label-sized pill with a minimum height of 44px. Center its text horizontally and vertically, and keep its label free of underlines in every state.
* Keep existing contact controls, verified social links, and the CTA together in a single right-aligned row, in that order. Leave exactly 8 rendered CSS pixels between the right edge of the last social link’s clickable box and the left edge of the CTA pill. Vertically center the targets and pill on the same line. Keep the 19px artwork centered within each header target as specified in section 9.
* If there are no verified social profiles, omit their targets and reserved spacing; the CTA retains the same right inset.
* If the centered navigation would overlap either side, keep the logo and action group on the first row and center the navigation across the full width of a second row. RentMeCT uses this arrangement from 761px through 1120px and a single desktop row above 1120px. Accommodate longer labels before they collide. Use the closed mobile layout at the site’s mobile breakpoint.
Desktop Navigation Link Hover
* On a hover-capable desktop, follow RentMeCT’s regular navigation links: hovering changes only the label’s text color to a contrasting site-brand accent. Keep the background clear and the label free of underlines, decorative lines, outlines, pills, borders, and shadows during pointer hover. Preserve the link’s size and position.
* Scope this rule to pointer hover on regular desktop navigation links. Preserve current-page and enabled states at rest, visible keyboard focus, CTA button styling, social icon styling, and the mobile menu’s existing interaction rules.
9. Social Media Profiles and Artwork
Use only supplied or verified official business social media profiles.
* Never invent social media URLs or link to unverified accounts.
* Remove standalone social media banners and their associated reserved spacing when consolidating social links into the header and mobile menu.
* Use identical social media artwork, ordering, and destinations throughout the website.
* When both Instagram and Facebook are present, display Instagram first and Facebook second.
* Preserve any additional verified social platforms using a consistent order across all pages.
Header Icon Dimensions
* Keep social icon artwork at its regular rendered size of 19 × 19 CSS pixels in both the closed mobile header and the desktop header. Preserve each link’s tap target and the spacing between links. Account for any existing header or ancestor scaling so the visible artwork measures 19 × 19 CSS pixels at the default browser zoom.
* Individual mobile tap targets: minimum 44 × 44px.
* Spacing between tap targets: approximately 2px.
Use tightly cropped artwork and object-fit: contain where applicable.
Ensure the entire social media mark is visible without clipping, distortion, excessive internal padding, or inconsistent scaling.
Every social media link must have an accessible name identifying its destination.
10. Responsive Behavior and Viewport Management
The mobile menu must adapt correctly to different devices, screen dimensions, orientations, and browser interfaces.
* Use dynamic viewport sizing, such as 100dvh, with appropriate fallbacks.
* Respect device safe areas using env(safe-area-inset-*) where necessary.
* Account for changing mobile browser address bars and navigation controls.
* Prevent horizontal overflow.
* Allow vertical scrolling in the middle content row when its contents exceed the available height.
* Keep the logo and X reachable while the content group scrolls.
* Ensure navigation labels, CTA buttons, social icons, and developer attribution never overlap.
* Ensure the developer attribution and separation line remain accessible when menu content exceeds the available viewport height.
* Handle viewport resizing and orientation changes without breaking the menu layout.
* Ensure the mobile menu closes appropriately when transitioning to the desktop layout.
Do not rely on fixed vertical offsets that only work on a specific phone model or viewport size.
11. Interaction and Accessibility
Opening the Menu
* Lock background scrolling while the menu is open.
* Preserve the original page scroll position.
* Prevent interaction with underlying page content.
* Use appropriate accessible dialog and navigation semantics.
* Update the hamburger’s aria-expanded state.
* Associate the hamburger with the menu using aria-controls.
* Ensure hidden menu elements are not keyboard-focusable when the menu is closed.
When opened using a keyboard, move focus to the X close button and display its keyboard focus indicator.
Keyboard Navigation
* Keep Tab and Shift+Tab cycling within the open menu.
* Maintain a logical focus order.
* Ensure every interactive element, including the REIMAGE hyperlink, is keyboard-accessible.
* If a visitor opens the menu using touch and subsequently presses Tab, immediately display the focus indicator on the newly focused control.
* Allow the Escape key to close the menu.
* Use appropriate :focus-visible behavior without unnecessarily displaying focus outlines during touch or mouse interactions.
Closing the Menu
When closing the menu using the X or Escape:
* Restore the original page scroll position.
* Restore background scrolling and interaction.
* Return focus to the hamburger button without causing an unwanted page scroll.
* Reset the relevant accessibility states.
* Remove temporary scroll locks, event listeners, and other menu-specific side effects.
Navigation and Customer Actions
Selecting a navigation link or primary CTA must close the menu and perform its original action.
Preserve all existing functionality, including:
* Internal page navigation.
* Same-page anchor navigation.
* External links.
* Booking systems.
* Shopping and checkout functionality.
* Contact actions.
* Existing modal or application triggers.
The REIMAGE attribution hyperlink must open its external destination without disrupting the original website’s navigation or scroll state.
For same-page destinations, release the scroll lock before navigating and ensure the target content is visible beneath the sticky header. Use appropriate scroll offsets, such as scroll-margin-top, where necessary.
Do not allow scroll restoration to override the intended destination after a navigation action.
12. Shared Component Architecture
Implement the header and mobile menu as reusable, centralized components or shared modules appropriate to the website’s existing technology stack.
* Avoid maintaining separate copies of the mobile menu on individual pages.
* Centralize shared styling, accessibility behavior, event handling, and responsive logic.
* Preserve page-specific navigation configurations where applicable.
* Use configurable navigation links, CTA properties, social media profiles, branding assets, and theme values.
* Include the developer attribution and its separation line within the shared mobile menu component.
* Maintain consistent attribution wording and hyperlink destination across all applicable pages.
* Reuse existing design tokens and CSS variables wherever possible.
* Avoid unnecessary third-party dependencies.
* Remove obsolete or duplicate menu implementations and conflicting styles.
* Prevent duplicate event listeners and inconsistent behavior between pages.
* Ensure future changes to the shared component propagate across all applicable public-facing pages.
Do not modify unrelated website functionality, backend systems, business logic, or page content.
13. Quality Assurance and Pre-Deployment Verification
Before deploying, inspect and test every public-facing page in narrow portrait, standard portrait, tall portrait, phone landscape, tablet, and desktop layouts.
Visual Verification
* Small logo correctly positioned in the top-left corner.
* Inspect the X immediately after opening by touch, mouse, and keyboard. Verify that only the two strokes are visible in every state, keyboard focus visibly changes the strokes, and tapping anywhere inside the full button closes the menu.
* X center aligned with the original hamburger center.
* Full-screen solid background covering all underlying elements.
* At each specified viewport height, verify that the first tappable row starts within 2 CSS pixels of its target after accounting for header clearance. Repeat with short and long menus.
* Consistent left-aligned navigation labels.
* Equal horizontal navigation gutters.
* Full-width dividers below every navigation row.
* No divider above the first navigation row.
* Centered, fully rounded primary CTA.
* Visually balanced CTA lettering.
* Centered social media group.
* At default browser zoom, measure the rendered width and height of each social SVG or image separately from its link. Verify all three states independently: 19 × 19 CSS pixels in the closed mobile header, 19 × 19 CSS pixels in the desktop header, and 25.6 × 25.6 CSS pixels inside the open mobile menu. Recheck the mobile header after closing the menu. Verify tap targets and spacing separately.
* Subtle horizontal separation line above the developer attribution.
* Centered "POWERED BY REIMAGE" attribution.
* Both portions of the attribution fully capitalized.
* Regular-weight "POWERED BY" and bold "REIMAGE."
* Attribution typography and colors consistent with the website’s active theme.
* Appropriate spacing between the social icons, attribution separation line, and attribution text.
* No Reimage logo, decorative icons, or additional branding elements.
* Consistent branding and theme compatibility.
* No clipping, overflow, overlap, or unintended layout shifts.
Functional Verification
* Shared menu operates consistently across every public page.
* Existing navigation labels, order, and destinations are preserved.
* Primary CTA retains its original functionality.
* All social media destinations are verified.
* Only the word "REIMAGE" is hyperlinked.
* The REIMAGE hyperlink opens https://reimagebs.com in a new browser tab.
* Developer attribution appears exactly once within the open mobile menu.
* Developer attribution is not displayed within the closed mobile header or desktop header.
* Attribution and separation line adapt correctly to light and dark themes.
* Compare open menus at the same viewport size and safe-area inset across sites. Measure from the bottom edge of the REIMAGE tap target to the menu bottom. Verify the specified inset before and after scrolling, with both short and long link lists, and with optional customer actions present or absent.
* Background scrolling is correctly locked and restored.
* Original scroll position is restored when dismissing the menu.
* Same-page navigation lands below the sticky header.
* Keyboard focus indicators appear correctly.
* Tab and Shift+Tab remain within the open menu.
* Escape closes the menu.
* Focus returns to the hamburger when appropriate.
* Hover and press states behave correctly.
* Orientation changes do not break the layout.
* Desktop navigation alignment remains intact.
* On each public page at desktop width, measure the logo’s left inset, the CTA’s right inset, the navigation group’s midpoint, and the 8px gap between the final social target and the CTA. Verify both desktop row arrangements, including pages with a different CTA or fewer social profiles.
* Mobile social icons appear immediately before the hamburger.
* No unrelated website functionality has been affected.
Inspect the rendered implementation at actual device sizes rather than relying solely on source-code review.
Resolve all identified visual, responsive, accessibility, and functional issues before deploying.
The final implementation should provide a consistent, professional navigation experience across all websites while allowing each business to retain its own identity, branding, navigation structure, and customer-facing functionality. The developer attribution must remain a subtle, consistent signature of REIMAGE without competing with the business’s own branding or primary customer actions.






ENABLED BUTTON STYLING
Give every enabled button subtle, visible feedback using a nearby shade of its existing background. On hover, lighten dark buttons slightly and darken light buttons slightly. Use the “Get directions” button in “This is our spot” as the reference: near-black becomes charcoal and the label stays white. Keep the same hue and preserve the label or icon color whenever contrast allows. If the border matches the fill, shift them together.
On keyboard focus, use the hover shade and a visible focus ring. On press, including touch, shift the shade one small step further in the same direction. Keep the button’s size and position steady.
Apply this to native buttons, icon buttons, and links styled as buttons throughout the page, including the header, hero, and sections farther down. Keep button labels free of underlines in every state, even when global link-hover styles apply. Verify each distinct button style at the desktop and mobile widths where it appears.
DO NOT UNDERLINE BUTTONS WHETHER ITS NAVIGATION, HERO OR ANYTHING ElSE. WHEN HOVERED OVER BUTTONS SHOULD CHANGE COLORS TO MATCH THE W|EBSITE STYLING BUT ENABLE VISuaL FEEDBACK THAT THIS BUTTON CAN BE PRESSED


FOOTER STYLING — Reusable website footer prompt
Build one responsive footer and reuse it across every public page. Use the site’s existing logo, typography, colors, and content width.
Organize links by destination. Inventory the public pages and preserve their URLs. Choose headings visitors will recognize, such as Reservations, Rent by trip type, or Service guides. Give each destination a descriptive label and place supporting pages and SEO guides in the relevant group. Use ordinary HTML anchors so links work without JavaScript.
Give legal pages their own group. Place Legal & privacy alongside the other groups at the same heading level and with the same styling. Include the site’s applicable policies, terms, accessibility statement, disclosures, and privacy choices. Put Cookie settings here and connect it to the site’s preference controls.
Adapt the footer to the screen. Use one subtle divider between the link groups and the closing area. Link the actual business logo to the homepage, preserve its proportions, and pair it with “© [current year] [business name].”
Screen	Link groups	Logo, copyright, and builder credit
Desktop · 901px and wider	Use left-aligned columns with headings on the same baseline and links stacked beneath.	Use one horizontal row. Keep the logo and copyright together on the left and the builder credit at the right edge of the same content area. Vertically center both groups.
Tablet · 641–900px	Use two columns and allow long labels to wrap.	Keep the logo and copyright together on the left. Center the full builder credit on its own line below.
Mobile · 640px and narrower	Keep short footers visible. For link-heavy footers, use expandable rows with labels and chevrons, including an independent Legal & privacy row.	Use two centered rows. Center the logo and copyright together as one unit on the first row. Center the entire Powered by REIMAGE BUSINESS SOLUTIONS phrase beneath it. Use the final accordion row’s bottom border as the single divider above the branding.
Center mobile branding against the screen. Give the closing area the full available width with equal left and right gutters. If using CSS Grid, use one full-width column such as grid-template-columns: minmax(0, 1fr) and center its children. Reset desktop alignment such as justify-content: space-between. Keep the logo-to-copyright gap inside the centered group. If text wraps, center the wrapped lines too.
Style the builder credit as text. Display the exact wording Powered by REIMAGE BUSINESS SOLUTIONS. Use regular weight for “Powered by.” Make only REIMAGE BUSINESS SOLUTIONS clickable, with https://reimagebs.com/ as its destination. Use a slightly heavier weight and a muted brand color with readable contrast. Darken the company name on hover. Keep the background transparent, omit underline and button styling, and show a visible keyboard-focus outline.
Verify before deployment. Check the homepage and an internal page at 320px, 390px, 640px, tablet width, and desktop width. On mobile, measure each row against the viewport midpoint. For the first row, measure from the logo’s left edge to the copyright text’s right edge. For the second, measure the full credit phrase, including “Powered by.” Each midpoint should be within 1 CSS pixel of the viewport midpoint. At 320px wide, both should land at 160px. Visually inspect the logo for uneven transparent padding that could make correctly positioned artwork look off-center.
Confirm the desktop branding and credit share one row, the tablet credit centers on its own line, and exactly one divider appears above the branding. Test long labels, keyboard navigation, every destination, the logo link, and Cookie settings. Give mobile controls at least 44px of tap height, maintain at least 4.5:1 contrast for normal text, and offset link underlines by at least 4px. If social icons are included, use official, active profiles and give each link an accessible name.

CONSENT BANNER STYLING
Reusable consent banner prompt
Build one shared cookie consent banner for every public page.
Match the website first. Inspect the site’s stylesheet and primary buttons before choosing colors. Use an existing solid brand color for the banner. Choose a shade from that palette that gives white text at least 4.5:1 contrast. Match the site’s font, button shape, and spacing. Apply the same palette to links, buttons, and their hover, selected, and keyboard-focus states. Use blue only when it belongs to the site’s established palette. Keep Cookie settings underlined and easy to find.
Layout. Center the banner along the bottom of the visible screen. On desktop, cap its width near 1100px and keep it shallow, with the explanation on the left and choices on the right. On mobile, leave at least 12px on each side and place the explanation above two equal-width buttons. Respect safe areas and mobile browser bars. At high zoom or on short screens, let the banner content scroll. Keep the page usable and its footer reachable.
Consent behavior. Explain in plain language what this specific site stores and what optional measurement it uses. If it uses no optional analytics or advertising cookies, say so. Give Accept optional and Reject optional equal visual weight, visible keyboard focus, and tap targets at least 44px high. Keep optional measurement off until accepted. Remember either choice across pages and reloads, and include a permanent Cookie settings link in the footer for changing preferences.
Verify before deploying. Compare the rendered banner with the site’s primary controls and confirm which existing brand color you used. Test in a fresh browser session at 320px, in landscape, and on desktop. Check centering, contrast, keyboard operation, acceptance, rejection, persistence after reload, and changing a saved choice from the footer.

Reusable prompt — Amanah-style scroll animation
Add a gentle, once-only fade-up as visitors scroll. Keep content already visible on arrival readable immediately. Apply the effect to headings, text groups, images, and cards below the fold. Animate each group or its children only once to avoid doubling the movement.
* Motion: Start at opacity: 0 and translateY(18px). Transition to full opacity and the natural position over 620ms, using cubic-bezier(.2,.7,.2,1) for both properties.
* Trigger: Use IntersectionObserver with threshold: 0.12 and rootMargin: "0px 0px -8% 0px". Reveal each element on entry, then stop observing it. It stays visible when visitors scroll back.
* Stagger: For sibling cards or grouped items, use delays of 0ms, 90ms, and 180ms, repeating for longer groups. Individual headings need no delay.
* Accessibility: Keep forms, navigation, dialogs, and sticky controls immediately usable. Reveal keyboard-focused content immediately. Show all content normally when JavaScript is unavailable, reduced motion is enabled, or the page is printed.
* Verification: Test on a narrow phone and desktop. Scroll down, scroll back up, open a direct section link, and tab into content below the fold. Confirm the motion plays once, preserves layout, and never leaves content hidden.


BUTTONS
Reusable prompt
Create a compact, pill-shaped call-to-action button labeled [BUTTON LABEL]. Use the website’s primary action color, or [BUTTON COLOR] if supplied. Apply the color as a solid fill at 100% opacity. Keep the surface flat, with no border, shadow, gradient, glow, or texture.
Make the button 32 px tall with 35 px of horizontal padding on each side. Let the label determine the width. A label the length of “Build Your System” should produce a button about 160 px wide. Set the corner radius to 9999 px so both ends form full semicircles. Center the label horizontally and vertically, keep it on one line, and omit icons.
Use the site’s UI font at 10 px, 600 weight, 12 px line height, and normal letter spacing. Preserve the label’s supplied capitalization. Use the theme’s text color for filled buttons if it has at least 4.5:1 contrast against the chosen fill. Otherwise, use whichever of white or near-black gives stronger contrast.
Keep the surrounding section’s existing background and content alignment. When supporting text appears above the button, use the theme’s muted text color and leave approximately 14 px between the text and the top of the pill. When another control follows directly below, leave an 8 px gap. Use the site’s existing hover, pressed, and keyboard-focus styles while preserving the pill shape and dimensions in every state.


AI TELLTALE VIBECODED STYLES
Audit and redesign the existing website to remove all obvious “AI-generated / vibe-coded” design patterns. Do NOT rebuild the site from scratch or change functionality unless necessary.

DESIGN RULES:

- No pill-shaped UI elements. Avoid excessive border-radius. Use square corners or subtle 2–6px radius where appropriate.
- No gradients anywhere. Use intentional solid colors.
- No decorative arrows, squiggles, floating shapes, sparkles, glows, blobs, or generic abstract graphics.
- No numbered “01 / 02 / 03” sections unless the content is genuinely sequential.
- No repetitive card grids for every piece of content. Use cards only when the information actually belongs in a card.
- Avoid the standard AI layout of centered headline → subtitle → two buttons → three cards.
- Avoid excessive centered text. Use strong editorial alignment and composition.
- Do not put every heading inside a badge, pill, eyebrow, or chip.
- Remove unnecessary icons, especially generic Lucide icons beside every heading or feature.
- Avoid excessive shadows, glassmorphism, glowing borders, backdrop blur, and floating containers.
- Do not overuse rounded rectangular buttons. CTAs should feel deliberate and visually integrated into the design.
- Avoid giant empty spacing that exists only to make the page look “premium.”
- Do not use generic AI marketing copy such as “Transform your business,” “Unlock your potential,” “Seamless solutions,” etc.
- Avoid repeating the same section structure throughout the page.
- Do not create fake statistics, testimonials, logos, reviews, or social proof.

DESIGN DIRECTION:

Make the website feel like it was designed by an experienced human designer using a strong grid, typography, spacing, proportion, contrast, photography, and hierarchy rather than UI gimmicks.

Prioritize:
1. Typography and type scale
2. Clear visual hierarchy
3. Strong grid/alignment
4. Intentional whitespace
5. Restrained color palette
6. High-quality imagery where appropriate
7. Clear calls to action
8. Consistent spacing system
9. Responsive mobile layouts
10. Accessibility and readability

Use typography, scale, positioning, borders, whitespace, and contrast to create visual interest instead of gradients, pills, icons, and decorative effects.

Every section should have a reason to exist. If a section is redundant, simplify or remove it.

IMPORTANT:
Preserve the existing brand identity, content, functionality, routes, integrations, forms, and business logic. Focus primarily on improving the visual design and UX.

The final result should feel custom-designed, restrained, professional, editorial, and intentional — NOT like a generic Tailwind/React/AI-generated landing page.