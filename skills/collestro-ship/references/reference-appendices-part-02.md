# Volume 10 - Reference Appendices (Part 2 of 5)

## Appendix D: Anti-pattern catalog

<a id="appendix-d-anti-pattern-catalog"></a>

An anti-pattern is a common response that appears helpful but produces worse outcomes. Each entry is linked to the law that explains why it fails.

### D.1 Inventing navigation to look distinctive

<a id="d-1-inventing-navigation-to-look-distinctive"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users hunt for familiar landmarks and leave when they cannot find them. |
| Corrective action | Keep the conventional structure and differentiate through content, typography, and interaction quality. |
| Related law | LAW-01 - Jakob's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.2 Replacing standard icons with bespoke glyphs

<a id="d-2-replacing-standard-icons-with-bespoke-glyphs"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Recognition collapses and every icon needs a label. |
| Corrective action | Use familiar icons; if a custom glyph is essential, pair it with a persistent text label. |
| Related law | LAW-01 - Jakob's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.3 Renaming standard actions to sound on-brand

<a id="d-3-renaming-standard-actions-to-sound-on-brand"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users must translate the brand vocabulary into task vocabulary on every use. |
| Corrective action | Keep verbs such as Save, Delete, Pay, and Send; put personality in surrounding copy. |
| Related law | LAW-01 - Jakob's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.4 Reordering checkout to match internal fulfillment logic

<a id="d-4-reordering-checkout-to-match-internal-fulfillment-logic"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The user's mental model of checkout is well formed and violation increases abandonment. |
| Corrective action | Mirror the expected order: identity, shipping, payment, review, confirmation. |
| Related law | LAW-01 - Jakob's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.5 Tiny icon-only buttons with no expanded hit area

<a id="d-5-tiny-icon-only-buttons-with-no-expanded-hit-area"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Missed taps, accidental neighboring actions, and abandonment. |
| Corrective action | Wrap the icon in a 44-48 px touch target and verify with device testing. |
| Related law | LAW-02 - Fitts's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.6 Full-row delete links next to primary row actions

<a id="d-6-full-row-delete-links-next-to-primary-row-actions"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | A small slip destroys data or triggers an irreversible flow. |
| Corrective action | Move destructive actions into an overflow menu and require confirmation for irreversible results. |
| Related law | LAW-02 - Fitts's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.7 Primary calls to action placed in far corners on large phones

<a id="d-7-primary-calls-to-action-placed-in-far-corners-on-large-phones"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | One-handed reach fails and the action feels physically awkward. |
| Corrective action | Move primary actions into the thumb arc or provide a bottom-anchored action area. |
| Related law | LAW-02 - Fitts's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.8 Overcrowded toolbars with adjacent targets of similar appearance

<a id="d-8-overcrowded-toolbars-with-adjacent-targets-of-similar-appearance"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users hit the wrong control and cannot tell which one fired. |
| Corrective action | Group, space, and visually separate controls; add a confirmation state for high-cost errors. |
| Related law | LAW-02 - Fitts's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.9 Displaying every filter, plan, and action at once

<a id="d-9-displaying-every-filter-plan-and-action-at-once"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Comparison cost rises and users either freeze or choose arbitrarily. |
| Corrective action | Prioritize three to five top filters, expose advanced options behind disclosure, and default to the most common configuration. |
| Related law | LAW-03 - Hick's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.10 Pricing pages with five undifferentiated tiers

<a id="d-10-pricing-pages-with-five-undifferentiated-tiers"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot map features to needs and often pick the cheapest or leave. |
| Corrective action | Limit to three tiers, highlight one recommended plan, and use a comparison table for details. |
| Related law | LAW-03 - Hick's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.11 Settings screens organized as one long alphabetical list

<a id="d-11-settings-screens-organized-as-one-long-alphabetical-list"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users must read the whole list to find one preference. |
| Corrective action | Group by user goal and add search. |
| Related law | LAW-03 - Hick's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.12 Checkbox grids of dozens of optional permissions

<a id="d-12-checkbox-grids-of-dozens-of-optional-permissions"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Each checkbox is a separate decision with no guidance. |
| Corrective action | Use sensible presets and explain each permission contextually. |
| Related law | LAW-03 - Hick's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.13 Long unstructured menus with more than nine peer items

<a id="d-13-long-unstructured-menus-with-more-than-nine-peer-items"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users scan repeatedly and miss items outside the first screen. |
| Corrective action | Group into labeled sections or move rare items into search. |
| Related law | LAW-04 - Miller's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.14 Dashboards showing every metric simultaneously

<a id="d-14-dashboards-showing-every-metric-simultaneously"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | No hierarchy means every number competes for the same limited workspace. |
| Corrective action | Promote three to five key metrics and disclose the rest. |
| Related law | LAW-04 - Miller's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.15 Multi-step forms that present all fields on one screen

<a id="d-15-multi-step-forms-that-present-all-fields-on-one-screen"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The user must hold the entire schema in mind while completing it. |
| Corrective action | Split into named steps with visible progress. |
| Related law | LAW-04 - Miller's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.16 Inline help that explains every option in a paragraph

<a id="d-16-inline-help-that-explains-every-option-in-a-paragraph"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Help text competes with the decision it supports. |
| Corrective action | Summarize in one line and link to detail. |
| Related law | LAW-04 - Miller's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.17 Rejecting phone numbers because of punctuation

<a id="d-17-rejecting-phone-numbers-because-of-punctuation"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot see the invalid character and conclude the form is broken. |
| Corrective action | Strip formatting, validate the significant digits, and show the normalized format. |
| Related law | LAW-05 - Postel's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.18 Silently truncating overlong input

<a id="d-18-silently-truncating-overlong-input"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users believe the full value was saved. |
| Corrective action | Show a character count and preserve the full value or explicitly warn before truncation. |
| Related law | LAW-05 - Postel's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.19 Guessing the date when the format is ambiguous

<a id="d-19-guessing-the-date-when-the-format-is-ambiguous"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | 03/04 can mean March 4 or April 3; a wrong guess can be costly. |
| Corrective action | Use an unambiguous picker or explicit format hints. |
| Related law | LAW-05 - Postel's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.20 Returning different error shapes for different failure types

<a id="d-20-returning-different-error-shapes-for-different-failure-types"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Clients must handle every variation and eventually miss one. |
| Corrective action | Define a stable error envelope with a machine-readable code and a human message. |
| Related law | LAW-05 - Postel's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.21 Ending checkout on a blank dashboard

<a id="d-21-ending-checkout-on-a-blank-dashboard"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The user cannot tell whether the order succeeded and remembers uncertainty. |
| Corrective action | Show a confirmation with order number, summary, and delivery estimate. |
| Related law | LAW-06 - Peak-End Rule |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.22 Celebrating before the action is actually complete

<a id="d-22-celebrating-before-the-action-is-actually-complete"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | A confetti moment followed by an error destroys trust. |
| Corrective action | Reserve celebration for confirmed success. |
| Related law | LAW-06 - Peak-End Rule |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.23 Ending onboarding with no forward path

<a id="d-23-ending-onboarding-with-no-forward-path"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users feel dumped and do not return. |
| Corrective action | End with the first real task or a clear next step. |
| Related law | LAW-06 - Peak-End Rule |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.24 Ending support interactions with a survey before resolution

<a id="d-24-ending-support-interactions-with-a-survey-before-resolution"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The last memory becomes paperwork. |
| Corrective action | Resolve, summarize, then ask for feedback. |
| Related law | LAW-06 - Peak-End Rule |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.25 Prioritizing a hero animation over form usability

<a id="d-25-prioritizing-a-hero-animation-over-form-usability"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users admire the entry and fail at the task. |
| Corrective action | Budget visual effort proportionally to task criticality. |
| Related law | LAW-07 - Aesthetic-Usability Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.26 Dark patterns dressed in premium styling

<a id="d-26-dark-patterns-dressed-in-premium-styling"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Polish increases trust and therefore the harm of deception. |
| Corrective action | Audit for harm independent of visual quality. |
| Related law | LAW-07 - Aesthetic-Usability Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.27 Polished marketing site with an unpolished product

<a id="d-27-polished-marketing-site-with-an-unpolished-product"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The mismatch feels like a bait-and-switch. |
| Corrective action | Carry the visual system into the app. |
| Related law | LAW-07 - Aesthetic-Usability Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.28 Decorative micro-interactions that delay input

<a id="d-28-decorative-micro-interactions-that-delay-input"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Delight becomes friction on repeat use. |
| Corrective action | Keep motion short, interruptible, and optional. |
| Related law | LAW-07 - Aesthetic-Usability Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.29 Highlighting every card and call to action

<a id="d-29-highlighting-every-card-and-call-to-action"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The page becomes a highlight reel and nothing is prioritized. |
| Corrective action | Define one primary action per screen and demote the rest. |
| Related law | LAW-08 - Von Restorff Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.30 Using red for both errors and promotional emphasis

<a id="d-30-using-red-for-both-errors-and-promotional-emphasis"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot tell whether red means danger or discount. |
| Corrective action | Reserve semantic colors for their meaning. |
| Related law | LAW-08 - Von Restorff Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.31 Animated banners competing with primary actions

<a id="d-31-animated-banners-competing-with-primary-actions"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Motion captures attention and pulls it away from the task. |
| Corrective action | Limit motion to feedback and state changes. |
| Related law | LAW-08 - Von Restorff Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.32 Bold text for entire paragraphs

<a id="d-32-bold-text-for-entire-paragraphs"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Bold stops signaling emphasis when everything is bold. |
| Corrective action | Use weight for headings and key terms only. |
| Related law | LAW-08 - Von Restorff Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.33 Hiding fee calculations behind a single total

<a id="d-33-hiding-fee-calculations-behind-a-single-total"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot verify what they are paying and trust erodes. |
| Corrective action | Show an itemized breakdown with an expandable detail. |
| Related law | LAW-09 - Tesler's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.34 Automatically applying defaults that change meaning

<a id="d-34-automatically-applying-defaults-that-change-meaning"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | A wrong default silently produces wrong outcomes. |
| Corrective action | Make defaults explicit and easy to change before commitment. |
| Related law | LAW-09 - Tesler's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.35 Removing advanced controls to simplify the screen

<a id="d-35-removing-advanced-controls-to-simplify-the-screen"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Experts route around the product or leave. |
| Corrective action | Provide an advanced mode or API. |
| Related law | LAW-09 - Tesler's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.36  burying security choices inside a wizard

<a id="d-36-burying-security-choices-inside-a-wizard"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot make informed decisions about risk. |
| Corrective action | Keep consent and risk information visible at the moment of choice. |
| Related law | LAW-09 - Tesler's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.37 Blank screens during navigation

<a id="d-37-blank-screens-during-navigation"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot tell whether the tap registered. |
| Corrective action | Render a skeleton or preserve the previous frame until the new one is ready. |
| Related law | LAW-10 - Doherty Threshold |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.38 Blocking spinners for background work

<a id="d-38-blocking-spinners-for-background-work"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The user is prevented from doing anything else. |
| Corrective action | Move work off the critical path and allow navigation. |
| Related law | LAW-10 - Doherty Threshold |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.39 Fake progress bars that jump to 99% and stall

<a id="d-39-fake-progress-bars-that-jump-to-99-and-stall"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The estimate becomes a lie and trust collapses. |
| Corrective action | Use indeterminate progress or honest estimates. |
| Related law | LAW-10 - Doherty Threshold |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.40 Delaying the entire page for a non-critical widget

<a id="d-40-delaying-the-entire-page-for-a-non-critical-widget"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The critical content is hostage to the slowest component. |
| Corrective action | Stream or lazy-load the secondary content. |
| Related law | LAW-10 - Doherty Threshold |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.41 Showing a progress bar that jumps from 20% to 80% unpredictably

<a id="d-41-showing-a-progress-bar-that-jumps-from-20-to-80-unpredictably"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot calibrate effort and lose trust. |
| Corrective action | Use even, measurable increments. |
| Related law | LAW-11 - Goal-Gradient Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.42 Resetting progress on a minor error

<a id="d-42-resetting-progress-on-a-minor-error"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The user loses the motivational investment and abandons. |
| Corrective action | Preserve completed steps and allow correction without restart. |
| Related law | LAW-11 - Goal-Gradient Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.43 Endless loading with no percentage

<a id="d-43-endless-loading-with-no-percentage"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The wait feels infinite. |
| Corrective action | Show determinate progress or an honest estimate. |
| Related law | LAW-11 - Goal-Gradient Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.44 Artificial countdowns that reset when the user returns

<a id="d-44-artificial-countdowns-that-reset-when-the-user-returns"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The system cries wolf and urgency loses meaning. |
| Corrective action | Use real deadlines only. |
| Related law | LAW-11 - Goal-Gradient Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.45 Clearing form data on session expiry

<a id="d-45-clearing-form-data-on-session-expiry"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The user loses work and the tension becomes resentment. |
| Corrective action | Persist drafts locally and restore after re-authentication. |
| Related law | LAW-12 - Zeigarnik Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.46 Generic return messages

<a id="d-46-generic-return-messages"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot tell what remains. |
| Corrective action | Name the task, the step, and the next action. |
| Related law | LAW-12 - Zeigarnik Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.47 Re-engagement emails that shame the user

<a id="d-47-re-engagement-emails-that-shame-the-user"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Tension is converted into avoidance. |
| Corrective action | Offer value and an easy resume link. |
| Related law | LAW-12 - Zeigarnik Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.48 Forced completion before allowing export

<a id="d-48-forced-completion-before-allowing-export"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users feel trapped. |
| Corrective action | Allow saving progress and leaving. |
| Related law | LAW-12 - Zeigarnik Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.49 Open-ended projects with no milestone

<a id="d-49-open-ended-projects-with-no-milestone"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Work expands and morale declines. |
| Corrective action | Define a first releasable milestone within two weeks. |
| Related law | LAW-13 - Parkinson's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.50 Deadline-driven crunch before launch

<a id="d-50-deadline-driven-crunch-before-launch"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Quality and health collapse at the moment quality matters most. |
| Corrective action | Move verification earlier and cut scope. |
| Related law | LAW-13 - Parkinson's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.51 Meetings without an agenda or end time

<a id="d-51-meetings-without-an-agenda-or-end-time"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Discussion expands to fill the calendar. |
| Corrective action | Set an agenda, a decision owner, and a hard stop. |
| Related law | LAW-13 - Parkinson's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.52 Using urgency to bypass review

<a id="d-52-using-urgency-to-bypass-review"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Risky changes ship unreviewed. |
| Corrective action | Keep review mandatory for high-risk changes regardless of deadline. |
| Related law | LAW-13 - Parkinson's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.53 Redesigning every screen equally

<a id="d-53-redesigning-every-screen-equally"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Effort is diluted across low-traffic areas. |
| Corrective action | Rank screens by traffic and task criticality, then focus. |
| Related law | LAW-14 - Pareto Principle |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.54 Fixing the most-reported bug rather than the most impactful one

<a id="d-54-fixing-the-most-reported-bug-rather-than-the-most-impactful-one"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Vocal users are not representative. |
| Corrective action | Weight by affected users and severity. |
| Related law | LAW-14 - Pareto Principle |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.55 Treating 80/20 as a precise law

<a id="d-55-treating-80-20-as-a-precise-law"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Teams argue about the ratio instead of ranking. |
| Corrective action | Use it as a ranking lens. |
| Related law | LAW-14 - Pareto Principle |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.56 Ignoring the long tail of security and compliance

<a id="d-56-ignoring-the-long-tail-of-security-and-compliance"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Rare catastrophic events can dominate expected loss. |
| Corrective action | Run a separate severity-weighted risk review. |
| Related law | LAW-14 - Pareto Principle |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.57 Long upfront tutorials before the first task

<a id="d-57-long-upfront-tutorials-before-the-first-task"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users skip or forget them. |
| Corrective action | Teach one action at the moment it is needed. |
| Related law | LAW-15 - Paradox of the Active User |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.58 Hiding essential actions in advanced menus

<a id="d-58-hiding-essential-actions-in-advanced-menus"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Active users settle for workarounds. |
| Corrective action | Surface the frequent action and disclose the rare one. |
| Related law | LAW-15 - Paradox of the Active User |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.59 Assuming documentation will fix a confusing interface

<a id="d-59-assuming-documentation-will-fix-a-confusing-interface"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users do not read it. |
| Corrective action | Fix the interface; use docs for reference and edge cases. |
| Related law | LAW-15 - Paradox of the Active User |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.60 Forcing a tour on every login

<a id="d-60-forcing-a-tour-on-every-login"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Interruption breeds resentment. |
| Corrective action | Show the tour once, with a permanent skip. |
| Related law | LAW-15 - Paradox of the Active User |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.61 Error summaries at the top of long forms

<a id="d-61-error-summaries-at-the-top-of-long-forms"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users fix one field and never see the rest. |
| Corrective action | Show inline errors beside each field and a summary with anchor links. |
| Related law | LAW-16 - Selective Attention |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.62 Banners for critical security warnings

<a id="d-62-banners-for-critical-security-warnings"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users focused on the task miss them. |
| Corrective action | Interrupt the action with a modal or inline warning at the decision point. |
| Related law | LAW-16 - Selective Attention |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.63 Toasts for errors that require action

<a id="d-63-toasts-for-errors-that-require-action"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | They disappear before the user can respond. |
| Corrective action | Use persistent inline messages for actionable errors. |
| Related law | LAW-16 - Selective Attention |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.64 Autoplaying motion in peripheral regions

<a id="d-64-autoplaying-motion-in-peripheral-regions"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | It competes with the task and can trigger vestibular discomfort. |
| Corrective action | Limit motion to state changes the user initiated. |
| Related law | LAW-16 - Selective Attention |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.65 Dense dashboards with every metric visible

<a id="d-65-dense-dashboards-with-every-metric-visible"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot find the signal. |
| Corrective action | Promote a few key metrics and disclose the rest. |
| Related law | LAW-17 - Cognitive Load Theory |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.66 Splitting a form label from its field across columns

<a id="d-66-splitting-a-form-label-from-its-field-across-columns"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Eye travel and memory load increase errors. |
| Corrective action | Keep labels adjacent to fields. |
| Related law | LAW-17 - Cognitive Load Theory |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.67 Jargon-heavy microcopy

<a id="d-67-jargon-heavy-microcopy"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users must translate instead of act. |
| Corrective action | Use user vocabulary. |
| Related law | LAW-17 - Cognitive Load Theory |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.68 Removing explanation to look simple

<a id="d-68-removing-explanation-to-look-simple"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users guess and make errors. |
| Corrective action | Keep a short, clear explanation at the point of need. |
| Related law | LAW-17 - Cognitive Load Theory |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.69 Modal prompts during focused work

<a id="d-69-modal-prompts-during-focused-work"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | They break the state and are often dismissed without reading. |
| Corrective action | Use non-blocking indicators and defer prompts to natural breaks. |
| Related law | LAW-18 - Flow |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.70 Autosave with no visible state

<a id="d-70-autosave-with-no-visible-state"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users stop to check whether work is saved. |
| Corrective action | Show a subtle persistent indicator. |
| Related law | LAW-18 - Flow |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.71 Forced tutorial steps in a creative tool

<a id="d-71-forced-tutorial-steps-in-a-creative-tool"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Exploration is part of the task. |
| Corrective action | Teach in context and allow skipping. |
| Related law | LAW-18 - Flow |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.72 Frequent full-screen transitions

<a id="d-72-frequent-full-screen-transitions"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Each transition resets attention. |
| Corrective action | Prefer in-place updates and smooth transitions. |
| Related law | LAW-18 - Flow |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.73 Labels far from their inputs

<a id="d-73-labels-far-from-their-inputs"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users must trace lines across the screen. |
| Corrective action | Place labels above or beside their fields. |
| Related law | LAW-19 - Gestalt Proximity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.74 Filter rows with equal spacing across unrelated filters

<a id="d-74-filter-rows-with-equal-spacing-across-unrelated-filters"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Everything reads as one group. |
| Corrective action | Cluster related filters and separate categories. |
| Related law | LAW-19 - Gestalt Proximity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.75 Cards with equal internal and external padding

<a id="d-75-cards-with-equal-internal-and-external-padding"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The card boundary is invisible. |
| Corrective action | Increase external spacing or add a border. |
| Related law | LAW-19 - Gestalt Proximity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.76 Dense tables with no row separation

<a id="d-76-dense-tables-with-no-row-separation"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users lose their place across columns. |
| Corrective action | Use row striping or adequate row height. |
| Related law | LAW-19 - Gestalt Proximity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.77 Three different primary button styles

<a id="d-77-three-different-primary-button-styles"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot tell which is the real action. |
| Corrective action | Define one primary button component. |
| Related law | LAW-20 - Gestalt Similarity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.78 Links styled like buttons

<a id="d-78-links-styled-like-buttons"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Click expectations differ. |
| Corrective action | Use distinct visual treatments for navigation versus action. |
| Related law | LAW-20 - Gestalt Similarity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.79 Same icon for different actions

<a id="d-79-same-icon-for-different-actions"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users mispredict the result. |
| Corrective action | Use unique, labeled icons. |
| Related law | LAW-20 - Gestalt Similarity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.80 Color used decoratively and semantically at once

<a id="d-80-color-used-decoratively-and-semantically-at-once"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Meaning collapses. |
| Corrective action | Separate brand color from status color. |
| Related law | LAW-20 - Gestalt Similarity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.81 Icons that rely on a missing critical detail

<a id="d-81-icons-that-rely-on-a-missing-critical-detail"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users complete them incorrectly. |
| Corrective action | Keep the distinguishing feature visible. |
| Related law | LAW-21 - Gestalt Closure |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.82 Abstract logos that read as unrelated objects

<a id="d-82-abstract-logos-that-read-as-unrelated-objects"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The brand becomes a Rorschach test. |
| Corrective action | Test recognition before committing. |
| Related law | LAW-21 - Gestalt Closure |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.83 Illustrations with ambiguous occlusion

<a id="d-83-illustrations-with-ambiguous-occlusion"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Depth and meaning reverse. |
| Corrective action | Clarify overlaps and contrast. |
| Related law | LAW-21 - Gestalt Closure |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.84 Sparse data visualizations

<a id="d-84-sparse-data-visualizations"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users fill gaps with wrong patterns. |
| Corrective action | Use adequate marks and interpolation cues. |
| Related law | LAW-21 - Gestalt Closure |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.85 Zigzag reading order in a multi-step flow

<a id="d-85-zigzag-reading-order-in-a-multi-step-flow"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users lose the sequence. |
| Corrective action | Use a single dominant direction. |
| Related law | LAW-22 - Gestalt Continuity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.86 Unrelated decorative lines crossing content

<a id="d-86-unrelated-decorative-lines-crossing-content"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | They imply relationships that do not exist. |
| Corrective action | Remove or reroute decorative lines. |
| Related law | LAW-22 - Gestalt Continuity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.87 Disconnected progress steps

<a id="d-87-disconnected-progress-steps"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users see independent tasks instead of a journey. |
| Corrective action | Reconnect with a visible line or numbering. |
| Related law | LAW-22 - Gestalt Continuity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.88 Crisscrossing connector lines in diagrams

<a id="d-88-crisscrossing-connector-lines-in-diagrams"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The eye follows the smoothest line, not the intended one. |
| Corrective action | Redesign layout to minimize crossings. |
| Related law | LAW-22 - Gestalt Continuity |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.89 Every element wrapped in a card

<a id="d-89-every-element-wrapped-in-a-card"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Visual noise and false grouping. |
| Corrective action | Use whitespace for most grouping; reserve containers for true groups. |
| Related law | LAW-23 - Gestalt Common Region |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.90 Unrelated actions inside a modal

<a id="d-90-unrelated-actions-inside-a-modal"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users assume they belong together. |
| Corrective action | Separate by task. |
| Related law | LAW-23 - Gestalt Common Region |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.91 Tinted rows without semantic meaning

<a id="d-91-tinted-rows-without-semantic-meaning"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users infer status. |
| Corrective action | Use tint only when it means something. |
| Related law | LAW-23 - Gestalt Common Region |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.92 Nested cards inside cards

<a id="d-92-nested-cards-inside-cards"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Hierarchy becomes unreadable. |
| Corrective action | Flatten and use typography instead. |
| Related law | LAW-23 - Gestalt Common Region |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.93 Low-contrast text on a busy background

<a id="d-93-low-contrast-text-on-a-busy-background"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The figure disappears. |
| Corrective action | Increase contrast or simplify the background. |
| Related law | LAW-24 - Gestalt Figure/Ground |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.94 Modals without backdrops

<a id="d-94-modals-without-backdrops"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The dialog competes with the page. |
| Corrective action | Add a scrim and disable background interaction. |
| Related law | LAW-24 - Gestalt Figure/Ground |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.95 Multiple competing focal points

<a id="d-95-multiple-competing-focal-points"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users cannot decide where to look. |
| Corrective action | Establish hierarchy. |
| Related law | LAW-24 - Gestalt Figure/Ground |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.96 Heavy shadows everywhere

<a id="d-96-heavy-shadows-everywhere"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Everything appears elevated and nothing recedes. |
| Corrective action | Reserve elevation for true overlays. |
| Related law | LAW-24 - Gestalt Figure/Ground |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.97 Decorative connector lines

<a id="d-97-decorative-connector-lines"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | They assert relationships that do not exist. |
| Corrective action | Remove decoration from diagrams. |
| Related law | LAW-25 - Gestalt Uniform Connectedness |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.98 Crossing lines in flowcharts

<a id="d-98-crossing-lines-in-flowcharts"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users follow the wrong path. |
| Corrective action | Redesign layout to reduce crossings. |
| Related law | LAW-25 - Gestalt Uniform Connectedness |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.99 Unclear arrow direction

<a id="d-99-unclear-arrow-direction"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users misread causality. |
| Corrective action | Use consistent arrowheads and labels. |
| Related law | LAW-25 - Gestalt Uniform Connectedness |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.100 Connectors without labels

<a id="d-100-connectors-without-labels"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The relationship type is ambiguous. |
| Corrective action | Label or use a legend. |
| Related law | LAW-25 - Gestalt Uniform Connectedness |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.101 Independent animations for a single conceptual object

<a id="d-101-independent-animations-for-a-single-conceptual-object"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The object feels fragmented. |
| Corrective action | Synchronize the parts. |
| Related law | LAW-26 - Gestalt Common Fate |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.102 Delayed feedback animation

<a id="d-102-delayed-feedback-animation"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The causal link breaks. |
| Corrective action | Respond within 100 ms. |
| Related law | LAW-26 - Gestalt Common Fate |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.103 Excessive parallax and scroll effects

<a id="d-103-excessive-parallax-and-scroll-effects"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Motion competes with content. |
| Corrective action | Use restraint and honor reduced motion. |
| Related law | LAW-26 - Gestalt Common Fate |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.104 Decorative confetti on every action

<a id="d-104-decorative-confetti-on-every-action"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Motion loses meaning. |
| Corrective action | Reserve celebration for meaningful completion. |
| Related law | LAW-26 - Gestalt Common Fate |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.105 Slightly misaligned columns

<a id="d-105-slightly-misaligned-columns"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users perceive error. |
| Corrective action | Snap to the grid. |
| Related law | LAW-27 - Gestalt Symmetry |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.106 Symmetric layouts that force unequal content into equal boxes

<a id="d-106-symmetric-layouts-that-force-unequal-content-into-equal-boxes"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Content is distorted. |
| Corrective action | Let content drive proportions. |
| Related law | LAW-27 - Gestalt Symmetry |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.107 Random asymmetry without purpose

<a id="d-107-random-asymmetry-without-purpose"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Visual instability. |
| Corrective action | Decide the focal point and balance around it. |
| Related law | LAW-27 - Gestalt Symmetry |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.108 Overly rigid symmetry

<a id="d-108-overly-rigid-symmetry"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The page feels static and formal. |
| Corrective action | Introduce controlled variation. |
| Related law | LAW-27 - Gestalt Symmetry |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.109 Designing for your own mental model

<a id="d-109-designing-for-your-own-mental-model"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The team is not the user. |
| Corrective action | Test with representative users. |
| Related law | LAW-28 - Gestalt Past Experience |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.110 Using obsolete metaphors

<a id="d-110-using-obsolete-metaphors"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | New users lack the referent. |
| Corrective action | Use abstract but clear symbols with labels. |
| Related law | LAW-28 - Gestalt Past Experience |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.111 Assuming global icon consistency

<a id="d-111-assuming-global-icon-consistency"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Meanings vary by culture. |
| Corrective action | Localize and test. |
| Related law | LAW-28 - Gestalt Past Experience |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.112 Ignoring first-generation smartphone users

<a id="d-112-ignoring-first-generation-smartphone-users"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Their schemas differ. |
| Corrective action | Research the full audience range. |
| Related law | LAW-28 - Gestalt Past Experience |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.113 Overlapping chart series without separation

<a id="d-113-overlapping-chart-series-without-separation"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users see a blob. |
| Corrective action | Separate, facet, or simplify. |
| Related law | LAW-29 - Prägnanz (Occam's Razor for perception) |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.114 Ambiguous icons

<a id="d-114-ambiguous-icons"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users complete them unpredictably. |
| Corrective action | Simplify and test. |
| Related law | LAW-29 - Prägnanz (Occam's Razor for perception) |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.115 Cluttered backgrounds

<a id="d-115-cluttered-backgrounds"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The figure is lost. |
| Corrective action | Reduce noise. |
| Related law | LAW-29 - Prägnanz (Occam's Razor for perception) |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.116 Complex diagrams with many crossing lines

<a id="d-116-complex-diagrams-with-many-crossing-lines"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The simplest path may not be the intended one. |
| Corrective action | Redesign layout. |
| Related law | LAW-29 - Prägnanz (Occam's Razor for perception) |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.117 Burying the primary action in the middle of a list

<a id="d-117-burying-the-primary-action-in-the-middle-of-a-list"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | It is overlooked. |
| Corrective action | Move it to the top or make it visually distinct. |
| Related law | LAW-30 - Serial Position Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.118 Long onboarding sequences with the value step in the middle

<a id="d-118-long-onboarding-sequences-with-the-value-step-in-the-middle"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users drop off before reaching it. |
| Corrective action | Move the aha moment earlier. |
| Related law | LAW-30 - Serial Position Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.119 Pricing tiers ordered arbitrarily

<a id="d-119-pricing-tiers-ordered-arbitrarily"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Position biases selection. |
| Corrective action | Deliberately place the recommended tier. |
| Related law | LAW-30 - Serial Position Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.120 Assuming all list items are equally seen

<a id="d-120-assuming-all-list-items-are-equally-seen"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Middle items are disadvantaged. |
| Corrective action | Use hierarchy and grouping. |
| Related law | LAW-30 - Serial Position Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.121 Fake crossed-out prices

<a id="d-121-fake-crossed-out-prices"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Deceptive anchoring damages trust and may violate consumer law. |
| Corrective action | Use real historical prices or remove the comparison. |
| Related law | LAW-31 - Anchoring and Adjustment |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.122 Leading with the most expensive plan to make others look cheap

<a id="d-122-leading-with-the-most-expensive-plan-to-make-others-look-cheap"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Manipulative framing. |
| Corrective action | Lead with the recommended plan and explain why. |
| Related law | LAW-31 - Anchoring and Adjustment |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.123 Suggested tip percentages that anchor excessively high

<a id="d-123-suggested-tip-percentages-that-anchor-excessively-high"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users feel pressured. |
| Corrective action | Offer a neutral default and allow custom amounts. |
| Related law | LAW-31 - Anchoring and Adjustment |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.124 Hiding the annual total until checkout

<a id="d-124-hiding-the-annual-total-until-checkout"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users feel misled. |
| Corrective action | Show both monthly and total pricing upfront. |
| Related law | LAW-31 - Anchoring and Adjustment |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.125 'You will lose everything' warnings for a downgraded plan

<a id="d-125-you-will-lose-everything-warnings-for-a-downgraded-plan"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Coercive and often misleading. |
| Corrective action | State exactly what changes and what is preserved. |
| Related law | LAW-32 - Loss Aversion |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.126 Hard-to-find cancel buttons

<a id="d-126-hard-to-find-cancel-buttons"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users feel trapped. |
| Corrective action | Make cancellation as easy as signup. |
| Related law | LAW-32 - Loss Aversion |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.127 Countdown timers that expire artificially

<a id="d-127-countdown-timers-that-expire-artificially"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | False urgency. |
| Corrective action | Use real deadlines only. |
| Related law | LAW-32 - Loss Aversion |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.128 Deleting user content immediately on downgrade

<a id="d-128-deleting-user-content-immediately-on-downgrade"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Punitive and trust-destroying. |
| Corrective action | Provide read-only access and export. |
| Related law | LAW-32 - Loss Aversion |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.129 Fake testimonials or stock-photo customers

<a id="d-129-fake-testimonials-or-stock-photo-customers"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Deceptive and damaging when discovered. |
| Corrective action | Use real customers with permission. |
| Related law | LAW-33 - Social Proof |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.130 Inflated user counts

<a id="d-130-inflated-user-counts"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Misleading. |
| Corrective action | Report accurately and define the metric. |
| Related law | LAW-33 - Social Proof |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.131 Celebrity endorsements without relevance

<a id="d-131-celebrity-endorsements-without-relevance"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Authority without expertise misleads. |
| Corrective action | Use domain experts. |
| Related law | LAW-33 - Social Proof |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.132 Logos of customers who did not consent

<a id="d-132-logos-of-customers-who-did-not-consent"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Legal and reputational risk. |
| Corrective action | Obtain written permission. |
| Related law | LAW-33 - Social Proof |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.133 Optimizing time on site

<a id="d-133-optimizing-time-on-site"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | It rewards confusion and addiction. |
| Corrective action | Measure task success and satisfaction. |
| Related law | LAW-34 - Goodhart's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.134 Rewarding ticket closure speed alone

<a id="d-134-rewarding-ticket-closure-speed-alone"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Quality drops. |
| Corrective action | Pair with resolution quality. |
| Related law | LAW-34 - Goodhart's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.135 Chasing signup volume

<a id="d-135-chasing-signup-volume"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Low-quality signups inflate the number. |
| Corrective action | Pair with activation and retention. |
| Related law | LAW-34 - Goodhart's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.136 Measuring test coverage percentage

<a id="d-136-measuring-test-coverage-percentage"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Tests can be written to inflate coverage without verifying behavior. |
| Corrective action | Pair with mutation testing and defect escape rate. |
| Related law | LAW-34 - Goodhart's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.137 Breaking changes without a deprecation window

<a id="d-137-breaking-changes-without-a-deprecation-window"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Customers break without warning. |
| Corrective action | Version and communicate. |
| Related law | LAW-35 - Hyrum's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.138 Relying on undocumented behavior internally

<a id="d-138-relying-on-undocumented-behavior-internally"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Internal teams become the hardest customers to migrate. |
| Corrective action | Document the contract. |
| Related law | LAW-35 - Hyrum's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.139 Silent UI rearrangement

<a id="d-139-silent-ui-rearrangement"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users lose muscle memory. |
| Corrective action | Communicate and provide a transition. |
| Related law | LAW-35 - Hyrum's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.140 Removing error text that users rely on

<a id="d-140-removing-error-text-that-users-rely-on"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Support workflows break. |
| Corrective action | Keep stable identifiers and improve clarity gradually. |
| Related law | LAW-35 - Hyrum's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.141 Deleting validation because it blocks a demo

<a id="d-141-deleting-validation-because-it-blocks-a-demo"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The validation may be protective. |
| Corrective action | Investigate and test before removal. |
| Related law | LAW-36 - Chesterton's Fence |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.142 Removing legacy code without tests

<a id="d-142-removing-legacy-code-without-tests"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Hidden behavior may be load-bearing. |
| Corrective action | Characterize behavior first. |
| Related law | LAW-36 - Chesterton's Fence |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.143 Simplifying a process because it feels bureaucratic

<a id="d-143-simplifying-a-process-because-it-feels-bureaucratic"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | It may encode a compliance requirement. |
| Corrective action | Check the regulation. |
| Related law | LAW-36 - Chesterton's Fence |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.144 Ignoring a workaround because it is unofficial

<a id="d-144-ignoring-a-workaround-because-it-is-unofficial"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | It may be holding the system together. |
| Corrective action | Understand it, then formalize or replace. |
| Related law | LAW-36 - Chesterton's Fence |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.145 Component teams with no end-to-end ownership

<a id="d-145-component-teams-with-no-end-to-end-ownership"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Every feature requires handoffs. |
| Corrective action | Form cross-functional teams. |
| Related law | LAW-37 - Conway's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.146 Reorganizing without considering architecture

<a id="d-146-reorganizing-without-considering-architecture"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | The system drifts. |
| Corrective action | Plan architectural impact. |
| Related law | LAW-37 - Conway's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.147 Multiple teams building the same capability

<a id="d-147-multiple-teams-building-the-same-capability"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Duplicate work and inconsistent UX. |
| Corrective action | Create a platform owner. |
| Related law | LAW-37 - Conway's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.148 Architecture review boards without implementation authority

<a id="d-148-architecture-review-boards-without-implementation-authority"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Decisions are ignored. |
| Corrective action | Give teams ownership and standards. |
| Related law | LAW-37 - Conway's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.149 Doubling the team in the final sprint

<a id="d-149-doubling-the-team-in-the-final-sprint"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Coordination cost exceeds capacity gain. |
| Corrective action | Freeze scope and add targeted expertise only. |
| Related law | LAW-38 - Brooks's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.150 Assigning new hires to the most critical path

<a id="d-150-assigning-new-hires-to-the-most-critical-path"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Highest-risk work needs the most context. |
| Corrective action | Give them independent, well-specified tasks. |
| Related law | LAW-38 - Brooks's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.151 Measuring progress by hours logged

<a id="d-151-measuring-progress-by-hours-logged"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Hours do not equal output. |
| Corrective action | Measure working software. |
| Related law | LAW-38 - Brooks's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.152 Assuming all tasks are parallelizable

<a id="d-152-assuming-all-tasks-are-parallelizable"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Sequential dependencies dominate. |
| Corrective action | Identify the critical path. |
| Related law | LAW-38 - Brooks's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.153 Single-point estimates presented as commitments

<a id="d-153-single-point-estimates-presented-as-commitments"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | They create false certainty. |
| Corrective action | Give ranges and confidence. |
| Related law | LAW-39 - Hofstadter's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.154 Padding every task individually

<a id="d-154-padding-every-task-individually"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Buffers multiply and hide the critical path. |
| Corrective action | Buffer at the project level. |
| Related law | LAW-39 - Hofstadter's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.155 Ignoring integration and review time

<a id="d-155-ignoring-integration-and-review-time"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | They are the largest hidden cost. |
| Corrective action | Include them explicitly. |
| Related law | LAW-39 - Hofstadter's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.156 Cutting testing to protect the date

<a id="d-156-cutting-testing-to-protect-the-date"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Defects cost more later. |
| Corrective action | Protect verification and cut scope. |
| Related law | LAW-39 - Hofstadter's Law |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.157 Judging a redesign on first exposure

<a id="d-157-judging-a-redesign-on-first-exposure"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users are biased toward the old design. |
| Corrective action | Test after several sessions. |
| Related law | LAW-40 - Mere Exposure Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.158 Changing the visual system every quarter

<a id="d-158-changing-the-visual-system-every-quarter"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Users never become familiar. |
| Corrective action | Stabilize and iterate gradually. |
| Related law | LAW-40 - Mere Exposure Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.159 Assuming initial dislike means failure

<a id="d-159-assuming-initial-dislike-means-failure"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Familiarity may change it. |
| Corrective action | Measure over time. |
| Related law | LAW-40 - Mere Exposure Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

### D.160 Overusing a jingle or animation

<a id="d-160-overusing-a-jingle-or-animation"></a>

| Aspect | Detail |
| --- | --- |
| Why it fails | Repetition becomes annoyance. |
| Corrective action | Vary and rest. |
| Related law | LAW-40 - Mere Exposure Effect |
| Detection question | Would a user who is focused on their goal notice this problem before it costs them something? |

## Appendix E: Template library

<a id="appendix-e-template-library"></a>

Templates are starting points, not rigid forms. Adapt them to the team's size and risk profile. Each template lists the sections that must be present for the artifact to be useful.

### E.1 Product requirements brief

<a id="e-1-product-requirements-brief"></a>

**Purpose.** Align a team on the problem, outcome, and scope before building.

**Required sections.**

- **Problem statement**
- **Target user and context**
- **Desired outcome and metric**
- **Scope and non-goals**
- **Risks and dependencies**
- **Open questions**
- **Decision owner**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.2 Design decision record

<a id="e-2-design-decision-record"></a>

**Purpose.** Capture why a design choice was made so future teams do not relitigate it.

**Required sections.**

- **Context**
- **Decision**
- **Alternatives considered**
- **Consequences**
- **Evidence**
- **Review date**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.3 Usability test plan

<a id="e-3-usability-test-plan"></a>

**Purpose.** Run a study that produces evidence rather than opinions.

**Required sections.**

- **Research question**
- **Participants**
- **Tasks and success criteria**
- **Method and setting**
- **Metrics**
- **Synthesis plan**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.4 Heuristic evaluation report

<a id="e-4-heuristic-evaluation-report"></a>

**Purpose.** Review an interface against established principles.

**Required sections.**

- **Scope**
- **Evaluators**
- **Findings by severity**
- **Evidence**
- **Recommendations**
- **Limitations**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.5 Accessibility audit

<a id="e-5-accessibility-audit"></a>

**Purpose.** Verify conformance and prioritize fixes.

**Required sections.**

- **Scope and standard**
- **Automated results**
- **Manual keyboard and screen reader results**
- **Issues by severity**
- **Remediation plan**
- **Retest results**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.6 Design critique

<a id="e-6-design-critique"></a>

**Purpose.** Give and receive feedback without defensiveness.

**Required sections.**

- **Context**
- **Goals**
- **What works**
- **What does not work**
- **Questions**
- **Next steps**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.7 Content style guide entry

<a id="e-7-content-style-guide-entry"></a>

**Purpose.** Keep terminology and voice consistent.

**Required sections.**

- **Term**
- **Definition**
- **When to use**
- **When not to use**
- **Example**
- **Related terms**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.8 Microcopy worksheet

<a id="e-8-microcopy-worksheet"></a>

**Purpose.** Write interface text that guides action.

**Required sections.**

- **Context**
- **User question**
- **Primary message**
- **Action label**
- **Error variant**
- **Character limit**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.9 Error message template

<a id="e-9-error-message-template"></a>

**Purpose.** Turn failures into recovery.

**Required sections.**

- **What happened**
- **Why**
- **What to do next**
- **Reference ID**
- **Support path**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.10 Empty state worksheet

<a id="e-10-empty-state-worksheet"></a>

**Purpose.** Design the first experience of a screen.

**Required sections.**

- **User question**
- **What is missing**
- **Why it matters**
- **Primary action**
- **Secondary action**
- **Illustration direction**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.11 Form design worksheet

<a id="e-11-form-design-worksheet"></a>

**Purpose.** Reduce friction and errors in data entry.

**Required sections.**

- **Purpose**
- **Field inventory**
- **Grouping**
- **Validation timing**
- **Help text**
- **Error recovery**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.12 Navigation model

<a id="e-12-navigation-model"></a>

**Purpose.** Organize destinations and labels.

**Required sections.**

- **User goals**
- **Top-level destinations**
- **Labels**
- **Hierarchy**
- **Cross-links**
- **Mobile adaptation**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.13 Launch checklist

<a id="e-13-launch-checklist"></a>

**Purpose.** Ensure nothing critical is missed before release.

**Required sections.**

- **Scope**
- **Feature flags**
- **Monitoring**
- **Rollback**
- **Support readiness**
- **Communication**
- **Go/no-go decision**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.14 Incident postmortem

<a id="e-14-incident-postmortem"></a>

**Purpose.** Learn from failure without blame.

**Required sections.**

- **Summary**
- **Timeline**
- **Impact**
- **Detection**
- **Response**
- **Root cause**
- **Contributing factors**
- **Action items**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.15 Threat model

<a id="e-15-threat-model"></a>

**Purpose.** Identify and prioritize security risks.

**Required sections.**

- **Assets**
- **Actors**
- **Entry points**
- **Threats**
- **Controls**
- **Residual risk**
- **Owner**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.16 Experiment plan

<a id="e-16-experiment-plan"></a>

**Purpose.** Design a test that produces a trustworthy answer.

**Required sections.**

- **Hypothesis**
- **Primary metric**
- **Guardrails**
- **Sample size**
- **Assignment**
- **Duration**
- **Decision rule**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.17 Analytics tracking plan

<a id="e-17-analytics-tracking-plan"></a>

**Purpose.** Keep instrumentation consistent.

**Required sections.**

- **Event name**
- **Trigger**
- **Properties**
- **PII policy**
- **Owner**
- **Downstream use**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.18 API contract

<a id="e-18-api-contract"></a>

**Purpose.** Define a stable interface.

**Required sections.**

- **Endpoint**
- **Method**
- **Request schema**
- **Response schema**
- **Errors**
- **Authentication**
- **Versioning**
- **Rate limits**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.19 Runbook

<a id="e-19-runbook"></a>

**Purpose.** Give on-call engineers a repeatable response.

**Required sections.**

- **Alert**
- **Impact**
- **Diagnosis**
- **Mitigation**
- **Escalation**
- **Rollback**
- **Communication**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.20 Rollout plan

<a id="e-20-rollout-plan"></a>

**Purpose.** Release safely with monitoring.

**Required sections.**

- **Stages**
- **Audience**
- **Metrics**
- **Success criteria**
- **Abort criteria**
- **Rollback**
- **Communication**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.21 Onboarding script

<a id="e-21-onboarding-script"></a>

**Purpose.** Teach only what users cannot infer.

**Required sections.**

- **First value moment**
- **Steps**
- **Copy**
- **Skip path**
- **Progress persistence**
- **Completion**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.22 Design system component spec

<a id="e-22-design-system-component-spec"></a>

**Purpose.** Document a reusable component.

**Required sections.**

- **Purpose**
- **Anatomy**
- **States**
- **Variants**
- **Accessibility**
- **Usage guidelines**
- **Code**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.23 Research repository entry

<a id="e-23-research-repository-entry"></a>

**Purpose.** Make findings discoverable and reusable.

**Required sections.**

- **Study**
- **Date**
- **Research question**
- **Method**
- **Participants**
- **Findings**
- **Implications**
- **Assets**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.24 Service level objective

<a id="e-24-service-level-objective"></a>

**Purpose.** Define and measure reliability.

**Required sections.**

- **Service**
- **Indicator**
- **Target**
- **Window**
- **Measurement**
- **Alerting**
- **Exclusions**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.25 Security incident response plan

<a id="e-25-security-incident-response-plan"></a>

**Purpose.** Coordinate under pressure.

**Required sections.**

- **Severity definitions**
- **Roles**
- **Detection**
- **Containment**
- **Eradication**
- **Recovery**
- **Communication**
- **Legal**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.26 Data retention schedule

<a id="e-26-data-retention-schedule"></a>

**Purpose.** Define how long data is kept.

**Required sections.**

- **Data category**
- **Purpose**
- **Retention period**
- **Deletion method**
- **Legal basis**
- **Owner**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.

### E.27 Deprecation notice

<a id="e-27-deprecation-notice"></a>

**Purpose.** Retire something without stranding users.

**Required sections.**

- **What changes**
- **Why**
- **Date**
- **Impact**
- **Migration path**
- **Support**
- **Contact**

**Usage guidance.** Keep the artifact short enough to read in one sitting. Link evidence rather than duplicating it. Review and update the artifact when the decision changes.
