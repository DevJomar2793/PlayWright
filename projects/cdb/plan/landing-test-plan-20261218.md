# CDB landing page test plan — 2026-12-18

Status: proposed; awaiting QA review and approval. Based on the linked exploration, not a verified product specification. No scripts generated.

Prerequisites: authorized public URL, clean unauthenticated browser, approved browser/viewport selection. No credentials or generated records needed. All cases are read-only; fault injection is browser-local and needs expectation approval. Database validation and actual email sending are outside scope.

[Exploration](../exploration/landing-exploration-20261218.md)

Form negative/boundary data cases are not applicable because the landing page has no real form inputs. Responsive boundaries and repeated tab transitions supply applicable boundary/edge coverage.

## CDB-LAND-01 — Structure and content

Priority: P1. Write risk: none. Data: illustrative page content only.

Steps: Open the landing page; inspect title, landmarks, main heading, sections and footer.

Expected / approval basis: Observed sections render with a single main heading and usable navigation.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-02 — Desktop section navigation

Priority: P1. Write risk: none. Data: illustrative page content only.

Steps: Activate Home, The workspace, How it works, See how it works and Back to top.

Expected / approval basis: Each reaches its named section without obscured headings; exact focus behavior needs confirmation.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-03 — Login entry links

Priority: P1. Write risk: none. Data: illustrative page content only.

Steps: Independently activate Log in, both Open your workspace links and Find your flow; return between actions.

Expected / approval basis: Each reaches /login and displays Welcome back.; submit no credentials.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-04 — Brand home navigation

Priority: P2. Write risk: none. Data: illustrative page content only.

Steps: Activate header and footer brand links from a scrolled landing page and the login return link.

Expected / approval basis: Home destination works; empty-href reload/scroll intent requires confirmation.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-05 — Preview tab states

Priority: P1. Write risk: none. Data: illustrative page content only.

Steps: Activate Attendees, Templates, Campaigns and return to Attendees.

Expected / approval basis: Exactly one tab selected and its corresponding panel visible; sample content consistent.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-06 — Keyboard accessibility

Priority: P1. Write risk: none. Data: illustrative page content only.

Steps: Use keyboard for skip link, links and tabs; inspect focus and tab arrow/Home/End behavior.

Expected / approval basis: Visible focus, operable controls and meaningful names; exact tab keyboard model requires review.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-07 — Responsive boundaries

Priority: P1. Write risk: none. Data: illustrative page content only.

Steps: Inspect 390×844 and 1440×900 plus approved narrow/intermediate widths; activate tabs and scroll sections.

Expected / approval basis: No document overflow or unintended clipping; essential navigation and CTAs reachable. Additional widths require approval.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-08 — Images and logos

Priority: P2. Write risk: none. Data: illustrative page content only.

Steps: Activate all panels; inspect image requests, intrinsic dimensions, object fit and accessible names.

Expected / approval basis: Visible resources load and are not unintentionally distorted; decorative alt intent requires design confirmation.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-09 — Email journey and motion

Priority: P2. Write risk: none. Data: illustrative page content only.

Steps: Scroll forward/back through illustrated journey; inspect status changes and reduced-motion setting.

Expected / approval basis: States remain understandable and do not claim real sending; exact animation/reduced-motion expectations need confirmation.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-10 — Network and console

Priority: P1. Write risk: none. Data: illustrative page content only.

Steps: Capture fresh GETs and bodies before navigation; compare document feedback and inspect failed requests.

Expected / approval basis: Document/assets succeed; classify preload warning and collection errors separately. No business API contract assumed.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

## CDB-LAND-11 — Failure and recovery

Priority: P2. Write risk: none. Data: illustrative page content only.

Steps: After approval, simulate an offline/resource failure in an isolated browser context, then restore connectivity and reload.

Expected / approval basis: Document actual fallback/recovery; no invented error text. Fault-injection behavior requires confirmation.

API/evidence: capture relevant GET status and sanitized response content where available; screenshot UI and record console/network findings. No mocked result represents backend success.

Execution status: Not executed. MCP observations are exploration evidence only. After approval, implement and review scripts before authorized execution. Preserve future results under projects/cdb/results/<run-id>/ and screenshots under projects/cdb/screen_shots/<run-id>/.
