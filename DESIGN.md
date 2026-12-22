# Grace Transportation design system

This document describes the current design for a Dallas–Fort Worth private SUV service. Use it as a baseline, not a fixed brief: a task may choose different colors, type, layout, photography or copy. [Task-specific design references](design/references/README.md) are optional inputs. The vendored [Hallmark skill](.agents/skills/hallmark/SKILL.md) is available when explicitly requested, not a prerequisite for a redesign.

## The public site

Lead with the Suburban at an airport curb. The desktop opens on a full-bleed dusk scene with text in the shaded side of the image. The mobile layout gives the vehicle its own crop above the heading. Keep the first full screen to the vehicle, a short heading, a factual line and the booking action.

Use the charcoal palette for the hero, vehicle, driver and booking areas. Give the services directory a single warm stone section to keep reading easy. Use the same “Book a ride” label above and below the page. Put DFW, Dallas Love Field, advance reservations and price confirmation close to the hero. Treat terminal and cabin visuals as illustrations until owner-approved photography is available.

The reference deck informed the composition, dark automotive photography and short copy. Grace’s booking flow, type and visual assets are its own. Confirm seat and luggage limits, insurance and licensing language, route rates, tracking and any testimonials with the owner before publishing those details. [Grace Transportation reference deck](https://www.perplexity.ai/computer/a/32460a50-347f-44b6-bc7e-2d7ab6b15f67)

## The driver workspace

The driver workspace uses the same charcoal surfaces, off-white text and distinct status colors. A compact header and practical navigation frame the work. Keep phone navigation within thumb reach and put status near rider and route information. Wider queue rows align rider, route and pickup information into columns. Keep destructive actions in their own disclosure, preserve keyboard navigation and leave room for long addresses and references.

## Shared visual language

| Role | Value |
| --- | --- |
| Canvas | `#111214` |
| Surface and tint | `#191B1E`, `#202327` |
| Ink and secondary text | `#F3F3F1`, `#B9BCC1` |
| Light services surface and ink | `#EDEAE3`, `#171716` |
| Hero and workspace header | `#0D0E10` |
| Action and active action | `#F3F3F1`, `#D7DADF` |
| Divider, border and control outline | `#2A2D31`, `#3D4147`, `#747981` |

- Semantic tokens are declared in `app/globals.css` and consumed by `app/admin/driver.css`. Public compositions and the stone section live in `app/chauffeur.css`. Keep warning, success, and error text paired with a meaningful state label.
- Use Archivo for display type and Inter for reading, inputs and denser operations. Scale the opening headline to the photo and viewport. Keep body text near 16 px and use smaller type for genuinely secondary information. Use tabular numerals for operational counts and prices.
- Use a centered 1,320 px shell, responsive gutters, small control radii and clear rules. Use spacing to group tasks. Avoid decorative pills, filler labels, icon decoration, stock gradients and repeated equal-weight card grids.
- Keep native controls, visible keyboard focus, labeled errors, pending feedback and distinct empty, error and receipt states. WCAG 2.2 AA is the target. Maintain 44 px primary touch targets, verify reflow at 320 px, and honor reduced motion. Motion should provide short feedback.

## Inspection and release

Review rendered photos, type, clipping, reading order and tap targets on phone, tablet and desktop. Exercise booking validation, review, retry and receipt, authentication, driver destinations and the schedule action. Keep backend routes, field names and provider workflows compatible. Use local fixtures for repeatable UI verification. Document any live-provider coverage separately. Run lint, type checking, tests and the production build before opening the PR. Run a Hallmark audit only when the task explicitly calls for it.
