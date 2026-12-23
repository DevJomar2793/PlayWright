# CDB Attendees Country input follow-up — 2026-12-23

Read-only Playwright MCP exploration on the approved authenticated Staging `/contacts` page. A non-read route guard was installed before opening the Add form. No Save or attendee write occurred.

The Country input was optional text with `maxlength=2` and pattern `[A-Za-z]{2}`. Normal typing of a generated two-letter ASCII value retained two characters with `patternMismatch=false`. After clearing the field, normal typing of the same two letters plus one more letter still retained the original two characters; `tooLong=false` because the third keystroke was prevented. Cancel closed the form. The route guard recorded zero blocked write attempts.

This verifies the browser input behavior sampled in MCP. It does not establish server validation or country search matching. The historical ATT-04 Country skip came from the automation's generic three-character fixture threshold, which conflicts with the approved two-character field limit.
