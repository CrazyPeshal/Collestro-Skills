# 35 UI & UX States Visual Guide

> Source: *35 UI & UX States Visual Guide* by Vikas Yadav (VikasBuilds, `vikasbuilds.com`). Complete reference covering all 35 interface states with when to use, what to show, what to avoid, quick checks, and tests.

APPS BY VIKAS                                                                                                       Meet Vikas →
GenzLudo                                                            Kachu
Ludo with 3D characters and up to 8 players. A                      Too much scrolling straining your neck? Add your
first-of-its-kind no-teaming-up feature keeps play                  addictive apps and complete daily neck exercises
fair. Try it - you'll love the difference.                          to unlock them.
Download on Google Play →                                           Download on Google Play →

## State 01: Ui & Ux States

Empty        State
Show what to do when there is no content yet.
WHEN TO USE IT
A new user opens a page before adding their first item.
EXAMPLE / MOBILE APP
9:41                                             WHAT TO SHOW
1. A clear message
My projects                             V        Say what is missing.
2. A simple reason
Explain what the page is for.
3. One next step
Use a clear action button.
AVOID
No projects yet                     • A blank screen.
Keep your work in one place.
Start with your first project.            • A button called "Click here".
• An error for a new account.
+ Create project
The user should quickly know:
"Nothing is here. I can add it."
Projects           Profile        Help

QUICK CHECK
Can a new user understand the page and take the next step?
Test it: tap "Create project". It should open the new project form.
Use this state only after loading has finished and no items exist.

## State 02: Ui & Ux States

Loading          State
Show that content is on its way without freezing the screen.
WHEN TO USE IT
The app is fetching data from the server or calculating results.
EXAMPLE / MOBILE APP
9:41                                    WHAT TO SHOW
1. Skeleton placeholders
Recent files                       V    Match the shape of incoming cards and text.
2. A gentle shimmer
Shows active progress rather than a frozen UI.
3. Immediate layout hints
Prevents annoying layout shifts when data arrives.
AVOID
• A blank white screen.
• An unlabelled infinite spinner.
• Blocking the entire screen for a small list.
The user should quickly know:
"The app is working. My content will appear shortly."
Loading fresh items...

Projects        Profile        Help

QUICK CHECK
Does the user immediately know that data is actively loading?
Test it: throttle network to Slow 3G and verify no layout shift occurs.
Keep skeleton box dimensions closely matched to the actual content.

## State 03: Ui & Ux States

Saving         State
Confirm the save request and stop repeated button taps.
WHEN TO USE IT
The user taps Save or Update and the server is storing changes.
EXAMPLE / MOBILE APP
9:41                                     WHAT TO SHOW
1. In-button spinner
Edit profile                        V    Replaces button text with an animated saving icon.
Profile Settings
2. Disabled interaction
Disables the button to prevent duplicate submissions.
Display Name                             3. Reassuring status
Vikas Yadav                            Informs the user that their edits are in flight.
Notification Email                       AVOID
vikas@vikasbuilds.com                   • Allowing multiple rapid taps on Save.
• Leaving the button completely unchanged.
Saving changes...           • Closing the form before the server confirms save.
The user should quickly know:
"My changes are being stored right now."

Projects           Profile      Help

QUICK CHECK
Can a user accidentally tap Save multiple times in a row?
Test it: rapidly tap "Save" 5 times and check network tab for 1 single request.
Always re-enable the button with an error message if the save fails.

## State 04: Ui & Ux States

Progress           State
Show real numerical progress for operations that take time.
WHEN TO USE IT
The user uploads large files, exports databases, or imports records.
EXAMPLE / MOBILE APP
9:41                                     WHAT TO SHOW
1. Exact progress bar
File upload                         V    Displays real percentage and transferred bytes.
2. File name and size
Confirms which item is currently transferring.
3. Clear cancel option
Allows users to stop the process if needed.
report_2026.pdf
14.2 MB / 21.8 MB          AVOID
• A fake timer bar that gets stuck at 99%.
Uploading... 65%            • Hiding how much time or data remains.
• A transfer that cannot be paused or cancelled.
Cancel upload

The user should quickly know:
"I know exactly how much has finished and how much
is left."

Projects           Profile      Help

QUICK CHECK
Does the progress indicator reflect actual server byte transfers?
Test it: pause network and confirm progress holds rather than jumping fake numbers.
For actions taking longer than 10 seconds, display estimated time remaining.

## State 05: Ui & Ux States

Error      State
Explain what went wrong in plain words and offer an instant retry.
WHEN TO USE IT
A server crash, bad API response, or connection failure occurs.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Friendly explanation
Transactions                         V    Uses plain human English instead of HTTP 500 codes.
2. Actionable retry CTA
One prominent blue button to trigger a fresh request.
3. Help / support link
Provides an escalation path if the issue persists.
AVOID
Could not load data                • Technical jargon like "Internal Server Error 500".
We had trouble connecting to the      • Blaming the user for a backend failure.
server.
Please check your internet and retry.
• A dead-end screen with no retry button.
The user should quickly know:
Try again
"Something failed, but I know how to retry
immediately."

Projects         Profile        Help

QUICK CHECK
Can the user recover from this error with a single tap?
Test it: reconnect internet, tap "Try again", and confirm data loads.
Never show raw database logs, stack traces, or uncaught JSON to users.

## State 06: Ui & Ux States

Permission               Denied
Tell users why access is restricted and who can grant it.
WHEN TO USE IT
A team member visits an admin page, billing tab, or private file.
EXAMPLE / MOBILE APP
9:41                                     WHAT TO SHOW
1. The exact required role
Team billing                         V   Explains what permission level is missing.
2. Who to contact
Points users to their workspace administrator.
3. A safe exit path
Provides buttons to request access or go back.
AVOID
Access Restricted                • A cold, cryptic "403 Forbidden" error.
You need Workspace Admin rights       • Pretending the page does not exist.
to manage team subscription and
invoices.
• Trapping the user with no navigation back home.
The user should quickly know:
Request admin access
"I understand why I cannot view this and who can give
me access."

Projects       Profile       Help

QUICK CHECK
Does the user have a direct way to request access or return home?
Test it: tap "Request access" and confirm admin receives an access notice.
Always identify which role is needed so users know who to contact.

## State 07: Ui & Ux States

Success           State
Celebrate completed actions and guide users toward the next step.
WHEN TO USE IT
A payment completes, an invoice is sent, or a new record is created.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. Positive visual badge
Invoices                              V    A crisp green checkmark confirming success.
2. Key transaction summary
Shows receipt number, amount, or recipient.
3. Logical next action
Clear buttons to view the result or create another.
AVOID
• Silent success where the UI does not change.
Invoice #1042 Sent!                 • Vague confirmations with no reference numbers.
Your invoice for $1,250 has been sent     • A dead-end screen with no forward navigation.
to client@company.com successfully.
View invoice details             The user should quickly know:
"My action succeeded and I have the confirmation
details."

Projects            Profile       Help

QUICK CHECK
Does the confirmation display the exact reference details just created?
Test it: verify invoice number and recipient match the user's input.
For minor updates, use a brief floating toast instead of a full page takeover.

## State 08: Ui & Ux States

No    Results         State
Help users recover when their search or filters return zero matches.
WHEN TO USE IT
A search keyword or active filter combination yields no records.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. The exact search query
Search records                        V    Displays the words and filters applied.
2. Helpful suggestions
xyz123
Suggests broader keywords or alternative terms.
3. One-tap filter reset
A prominent blue button to reset all filters.
AVOID
• Confusing this with an Empty State (new account).
No matching records                 • Leaving an empty white space with no message.
We found no results for "xyz123".       • Forcing users to backspace every character manually.
Try checking your spelling or clearing
filters.                     The user should quickly know:
Clear search filters
"Nothing matched my search, but I can easily reset it."

Projects           Profile        Help

QUICK CHECK
Does tapping 'Clear filters' immediately restore the full list?
Test it: tap "Clear search filters" and verify all items reappear instantly.
Always differentiate between 'zero records created' and 'zero search matches'.

## State 09: Ui & Ux States

Validation              State
Highlight errors inline right next to the offending input field.
WHEN TO USE IT
A user types an invalid email, weak password, or skips a required field.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. High-contrast red border
Sign up                              V     Clearly outlines the specific field with an error.
Create Account
2. Actionable corrective text
Explains exactly how to fix the input below the field.
Full name                                  3. Live re-validation
Vikas Yadav                              Clears the error badge as soon as the user corrects it.
Work email *                               AVOID
vikas@invalid                            • Flashing errors before the user even finishes typing.
Please enter a valid email (e.g.           • Generic messages like "Invalid input".
name@work.com)                             • Clearing the user's password or input on error.
Continue
The user should quickly know:
"I see exactly where the mistake is and how to fix it."

Projects          Profile        Help

QUICK CHECK
Does the error indicator disappear the moment the user corrects the input?
Test it: type a valid email format and confirm the red outline disappears.
Validate on field blur or form submit, not on the very first keystroke.

## State 10: Ui & Ux States

Warning           State
Warn users before destructive or irreversible actions take place.
WHEN TO USE IT
Deleting an entire project, cancelling a subscription, or purging logs.
EXAMPLE / MOBILE APP
9:41                                        WHAT TO SHOW
1. Prominent warning symbol
Project settings                        V   Amber/red badge highlighting permanent danger.
2. Specific consequences
Lists exactly what will be lost (e.g. 42 files).
3. Distinct button hierarchy
Destructive button in red, safe Cancel in neutral gray.
Delete this project?                 AVOID
All 42 files and comments will be       • Vague questions like "Are you sure?".
permanently erased. This action
cannot be undone.               • Hiding the real impact of the action.
• Making the delete button look like the default safe option.
Yes, delete project

The user should quickly know:
"I understand the permanent impact before making my
Cancel

choice."

Projects           Profile       Help

QUICK CHECK
Is Cancel the safest, most obvious button to prevent mistakes?
Test it: verify tapping outside the modal safely cancels the deletion.
For critical actions, require the user to type the project name to confirm.

## State 11: Ui & Ux States

Offline      State
Keep cached data readable and protect user work without internet.
WHEN TO USE IT
The device loses Wi-Fi or cellular network connection.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Persistent offline banner
My notes                              V   Subtle top bar indicating offline mode.
2. Cached content display
Shows previously loaded records seamlessly.
You are offline. Showing saved copy.   3. Safe draft storage
Assures users that new edits are saved locally.
AVOID
• Crashing the app or showing a white blank screen.
No Internet Connection             • Discarding user input typed while offline.
Your offline drafts are safe.        • Showing an infinite spinner that never times out.
Changes will sync when reconnected.
The user should quickly know:
Check connection                "I am offline, but my work is safe and I can read my
saved files."

Projects          Profile        Help

QUICK CHECK
Can the user read cached notes and write drafts without internet?
Test it: turn on Airplane mode and verify notes remain readable and editable.
Disable remote-only actions with clear tooltips while offline.

## State 12: Ui & Ux States

Reconnecting                State
Show automatic reconnection status without alarming the user.
WHEN TO USE IT
The network drops briefly and the app attempts automatic reconnection.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Gentle status banner
Live workspace                        V   Top notification showing active reconnect attempt.
2. Attempt counter
Shows current attempt number (e.g. Attempt 2 of 5).
Reconnecting to server... (Attempt 2
of 5)                   3. Manual retry shortcut
Allows users to trigger immediate reconnection.
AVOID
• Flickering between connected and disconnected modals.
• Throwing full-screen error alerts for 2-second drops.
Connecting again...                • Resetting open editor forms on reconnect.
Signal dropped temporarily.
We are re-establishing your connection.
The user should quickly know:
"The app is handling the network hiccup
automatically."
Retry now

Projects         Profile         Help

QUICK CHECK
Does the app seamlessly resume the session once internet restores?
Test it: turn Wi-Fi back on and verify banner disappears without page reload.
Use exponential backoff (2s, 4s, 8s) to avoid overwhelming your API.

## State 13: Ui & Ux States

Session          Expired
Ask for re-authentication while preserving unsaved work.
WHEN TO USE IT
A login token or security cookie expires due to inactivity.
EXAMPLE / MOBILE APP
9:41                                           WHAT TO SHOW
1. Plain security reason
Account security                           V   Explains session timed out to protect the account.
2. Pre-filled user email
Saves user time with their account pre-selected.
3. Seamless resume
Session Expired                   Returns directly to the exact page and form after login.
For your security, please sign in
again to continue your work           AVOID
without losing changes.             • Hard redirecting to home page and wiping unsaved input.
vikas@vikasbuilds.com                   • Cryptic unhandled "401 Unauthorized" errors.
• Forcing users to start multi-step forms from scratch.
Enter your password
The user should quickly know:
Sign in and continue
"My session expired for safety, but I will not lose my
Switch account                   work."

Projects            Profile         Help

QUICK CHECK
Does logging back in preserve typed inputs on the current screen?
Test it: let session expire, sign back in, and confirm form data is intact.
Store drafted form contents in local storage before displaying the login modal.

## State 14: Ui & Ux States

Unsaved             Changes
Prevent accidental loss when navigating away from dirty forms.
WHEN TO USE IT
The user taps Back, closes a tab, or clicks a link with unsaved edits.
EXAMPLE / MOBILE APP
9:41                                        WHAT TO SHOW
1. Explicit loss warning
Document editor                         V   States clearly that edits will be discarded if closed.
2. Name of modified item
Reminds users which document has pending changes.
3. Three clear choices
Save & continue, Discard changes, or Stay on page.
Unsaved Changes                     AVOID
You have unsaved edits in 'Project
Brief'. Do you want to save before       • Letting users close forms with zero warning.
leaving?                    • Confusing ambiguous buttons like "Yes / No".
Save and continue              • Treating minor read-only page views as dirty forms.
Discard changes
The user should quickly know:
Stay on this page               "I have unsaved edits and can choose whether to keep
or discard them."

Projects           Profile      Help

QUICK CHECK
Does clicking 'Stay on this page' keep all typed text completely intact?
Test it: type text, tap Back, select Stay, and verify text is preserved.
Highlight modified fields in the background so users see what changed.

## State 15: Ui & Ux States

Partial       Success
Distinguish successful items from failed ones in batch tasks.
WHEN TO USE IT
A batch action (e.g. uploading 10 images) finishes with 2 errors.
EXAMPLE / MOBILE APP
9:41                                             WHAT TO SHOW
1. Clear tally
Batch upload                                 V   Displays exact counts (e.g. 2 succeeded, 1 failed).
Upload results: 2 of 3 done                      2. Exact reason per failure
Lists why each failed item could not be completed.
photo_1.jpg                   Success          3. Targeted retry button
A single button to retry only the failed subset.
photo_2.jpg                   Success
AVOID
photo_3.jpg                       Failed       • Labeling the entire batch as complete failure.
Reason: File exceeds 10 MB limit                 • Forcing users to re-upload files that already succeeded.
Retry 1 failed file
• Hiding which specific records encountered errors.
The user should quickly know:
"Most files uploaded, and I only have to fix the one that
failed."

Projects            Profile          Help

QUICK CHECK
Does clicking retry process only the failed records without duplicates?
Test it: tap "Retry failed" and confirm successful items are not duplicated.
Keep completed item IDs clearly confirmed so users know they are safe.

## State 16: Ui & Ux States

Disabled           State
Explain why an action cannot be performed yet.
WHEN TO USE IT
A submit button is locked until all required fields are filled.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Reduced visual weight
Checkout                           V      Faded color (40% opacity) and not-allowed cursor.
2. Helpful inline hint
Explains what requirement is missing right above or on hover.
3. Instant activation
Button illuminates immediately once fields are satisfied.
undefined                  AVOID
undefined                 • Completely unresponsive "mystery" disabled buttons.
• Leaving users guessing which form field was missed.
Place order ($49)            • Hiding the button entirely from the page.
The user should quickly know:
"I know what is missing before I can click this button."

Projects          Profile      Help

QUICK CHECK
Does filling the missing field instantly activate the button?
Test it: complete the required field and check that button color turns active blue.
Prefer keeping buttons active and showing inline field hints on tap.

## State 17: Ui & Ux States

Confirmation                State
Confirm deliberate human intent for high-impact actions.
WHEN TO USE IT
Revoking API keys, transferring team ownership, or deleting records.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. Named subject
Team members                           V   Explicitly names the item or person being affected.
2. Immediate consequence
Explains that access will be lost right away.
3. Clear action verbs
Uses "Remove member" instead of generic "OK".
Remove team member?                 AVOID
Are you sure you want to remove
Sarah from the project? She will
• Using confirmation popups for harmless everyday clicks.
immediately lose access to all        • Ambiguous button labels like "Yes" and "No".
shared repositories.             • Confusing confirmation with an error dialog.
Yes, remove member
The user should quickly know:
Keep member
"I can double-check before making an important
decision."

Projects        Profile        Help

QUICK CHECK
Can the user easily back out by tapping Cancel or pressing Esc?
Test it: press Escape and ensure the modal dismisses without any change.
Reserve confirmation dialogs only for irreversible or destructive actions.

## State 18: Ui & Ux States

Timeout           State
Prevent duplicate charges when external servers take too long.
WHEN TO USE IT
A payment gateway, bank webhook, or API call exceeds the deadline.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. Explicit timeout notice
Payment status                       V     Explains the server exceeded the response deadline.
2. Duplicate caution
Warns users not to double-click or re-submit payments.
3. Status verification CTA
Offers a safe button to verify transaction receipt.
AVOID
Request Timed Out                   • Letting spinners run indefinitely without timing out.
The bank server took too long to reply.   • Allowing users to accidentally double-charge cards.
Please do not re-pay until checking
status.
• Crashing with unparsed connection drop errors.
The user should quickly know:
Check payment status
"The gateway was slow, but I should verify before
trying again."

Projects         Profile        Help

QUICK CHECK
Does the UI prevent the user from triggering duplicate charges?
Test it: ensure the payment CTA is disabled while checking transaction status.
Include the transaction reference ID so support agents can look it up.

## State 19: Ui & Ux States

Conflict         State
Protect concurrent edits when another person changes a record.
WHEN TO USE IT
Two collaborators edit the same task, article, or record at the same time.
EXAMPLE / MOBILE APP
9:41                                        WHAT TO SHOW
1. Who edited and when
Document sync                           V   Names the teammate and timestamp of competing edit.
2. Side-by-side diff
Visual comparison between server and local edits.
3. Non-destructive options
Merge, overwrite, or save local version as a copy.
Edit Conflict Detected
Alex saved a new version 2          AVOID
minutes ago while you were
working. How would you like to       • Silently overwriting someone else's work (last-write-wins).
proceed?                   • Erasing the current user's drafted edits.
Review and merge
• A cryptic database concurrency error.
Keep my version                 The user should quickly know:
"There is an edit conflict, but my changes will not be
Save as copy
wiped out."

Projects           Profile       Help

QUICK CHECK
Can the user save their edits as an independent copy?
Test it: select "Save as copy" and confirm both documents exist safely.
Never overwrite records silently without notifying the user.

## State 20: Ui & Ux States

Upload            / Download                State
Provide visibility and individual controls for multi-file transfers.
WHEN TO USE IT
Users upload gallery images, attach project files, or download archives.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Per-file progress
Media manager                        V    Individual progress bars and transfer speeds.
Transferring 3 files...                   2. Instant thumbnail preview
Visual recognition of images and document types.
hero-banner.png                 100%    3. Itemized control
Done (2.4 MB)                           Ability to cancel or retry individual files separately.
product-demo.mp4                45%     AVOID
Uploading 45% (3.1 MB/s)                 • A single generic bar hiding individual failures.
• No option to abort a heavy transfer in progress.
data-sheet.pdf                   0%      • Leaving the user unaware of current network speed.
Waiting in queue...
The user should quickly know:
"I can see exactly which files finished, are uploading,
or waiting."
Cancel all

Projects              Profile    Help

QUICK CHECK
Can the user cancel a single heavy file without aborting the others?
Test it: tap 'X' on file 2 and confirm file 1 remains completed.
Show thumbnail previews for image and media uploads.

## State 21: Ui & Ux States

Background                Processing
Let users continue other work while heavy tasks run in the background.
WHEN TO USE IT
Generating monthly financial reports, exporting ZIPs, or transcoding video.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Reassurance to leave
Analytics reports                     V   Tells users they can safely close or navigate away.
2. Estimated duration
Shares expected processing time (e.g. ~2 minutes).
3. Delivery notification
Explains how results will be delivered (email or in-app bell).
AVOID
Generating Report...               • Forcing users to stare at a modal for 5 minutes.
Processing 12,500 transactions.        • Cancelling the entire job if the user switches tabs.
We will notify you by email when it's
ready.
• Failing to notify users when the job finishes.
The user should quickly know:
Continue browsing
"The system is working in the background; I can do
other tasks."

Projects          Profile        Help

QUICK CHECK
Can the user switch tabs without interrupting the background job?
Test it: navigate away during export and verify notification arrives when done.
Send an in-app toast or email when the background task finishes.

## State 22: Ui & Ux States

Cancelled           State
Confirm when a process was aborted and clean up temporary state.
WHEN TO USE IT
The user cancels a file upload, stops an export, or declines a checkout.
EXAMPLE / MOBILE APP
9:41                                     WHAT TO SHOW
1. Explicit cancellation notice
Export status                       V    Confirms the cancellation completed cleanly.
2. Zero side-effects assurance
Assures that no partial or unwanted changes were saved.
3. Restart CTA
One-tap button to restart if cancelled accidentally.
AVOID
• Leaving users unsure if changes were partially committed.
Export Cancelled                • Leaving orphaned temporary files taking up disk space.
The database export was stopped.      • Treating voluntary user cancellation like an application crash.
No temporary files were created.
Start export again            The user should quickly know:
"My cancellation went through cleanly and nothing
was saved."

Projects           Profile      Help

QUICK CHECK
Does restarting the process initialize with clean default values?
Test it: tap "Start export again" and verify fresh configuration loads.
Immediately release allocated memory and network sockets upon cancellation.

## State 23: Ui & Ux States

Maintenance             State
Communicate planned downtime clearly with expected completion time.
WHEN TO USE IT
Scheduled database migrations, server maintenance, or system upgrades.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. Friendly, calm explanation
VikasBuilds                            V   Explains downtime is scheduled improvement, not a crash.
2. Estimated completion time
Shows specific return time in UTC and local timezone.
3. Status page link
Direct button to live status page (status.domain.com).
AVOID
Scheduled Maintenance               • Serving generic 500 error pages during planned maintenance.
We are upgrading our database       • Leaving users wondering if the app was shut down.
infrastructure.
Expected return: 4:30 PM UTC.
• Hosting the status page on the exact same offline server.
The user should quickly know:
Check system status
"The app is down for planned work and will be back
shortly."

Projects          Profile       Help

QUICK CHECK
Does the status link lead to an independently hosted status dashboard?
Test it: click "Check system status" and confirm it opens the live uptime tracker.
Cache maintenance pages at the CDN edge so downtime doesn't overload origin.

## State 24: Ui & Ux States

First-Time         User
Welcome brand-new users with an actionable 3-step activation path.
WHEN TO USE IT
A user signs up and enters the dashboard for the very first time.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. Warm personalized greeting
Welcome aboard                        V    Welcomes the user by name with an encouraging tone.
Welcome, Vikas! 👋
2. Short 3-step checklist
Clear, bite-sized tasks to reach the first value moment.
Complete these 3 steps to set up:
3. Single prominent CTA
✓ Create workspace                      Focuses the user's attention on step 1 without overwhelm.
AVOID
2 Invite 1 team member                  • Dumping new users onto a totally empty, confusing screen.
• Bombarding them with 10 sequential modal tooltips.
3 Create your first task
• Hiding the skip button for experienced users.
Invite team member              The user should quickly know:
"I know exactly where to start and what to do first."

Projects          Profile         Help

QUICK CHECK
Can the user dismiss the guide and explore freely if they prefer?
Test it: verify a clear "Skip for now" link exists beside the primary CTA.
Focus first-time guidance on reaching the 'Aha!' moment as quickly as possible.

## State 25: Ui & Ux States

Completion              State
Celebrate milestones and bridge users smoothly into the main workflow.
WHEN TO USE IT
All onboarding steps are finished, KYC is approved, or setup is complete.
EXAMPLE / MOBILE APP
9:41                                     WHAT TO SHOW
1. Celebratory visual
Workspace setup                     V    A cheerful completion badge or subtle celebration graphic.
2. Summary of achievements
Confirms key milestones achieved (domain, billing, team).
3. Launchpad button
A prominent blue button opening the main active workspace.
AVOID
• An anti-climactic ending that leaves users asking "Now
All 5 Steps Complete!                what?".
Your workspace is fully configured
and ready to invite clients.       • Trapping users inside completed setup wizards.
• Heavy animations that freeze older mobile devices.
Go to dashboard
The user should quickly know:
"I have completed all requirements and am ready to
get to work."
Projects          Profile       Help

QUICK CHECK
Does the primary CTA take the user straight into their live dashboard?
Test it: tap "Go to dashboard" and confirm setup wizard does not show again.
Keep celebratory animations lightweight (CSS or SVG) so they never lag.

## State 26: Ui & Ux States

Hover       / Focus           / Pressed
Provide immediate tactile visual feedback across all input methods.
WHEN TO USE IT
Users hover with a mouse, tap with a finger, or navigate with a keyboard Tab.
EXAMPLE / MOBILE APP
9:41                                    WHAT TO SHOW
1. Distinct hover state
Interactive states             V        Slight elevation and color darkening on cursor hover.
Button States
2. Immediate tap feedback
Depressed scale or active shade on touch down.
Default                                 3. Accessible focus ring
Continue                High-contrast 2px/3px outline for keyboard accessibility.
Hover (Mouse)                           AVOID
Continue                • Using `outline: none` without providing an accessible
Pressed (Touch)                            alternative.
• Zero visual response when tapping buttons on mobile.
• Hover effects that stick or get stuck on mobile touch.
Continue

Focus (Keyboard)
Continue                   The user should quickly know:
"I can clearly see and feel that my tap or keystroke
registered."
Projects         Profile   Help

QUICK CHECK
Can you navigate and activate the button using only Tab + Enter?
Test it: press Tab on keyboard and verify high-contrast blue focus ring appears.
Never strip browser focus rings without adding an accessible high-contrast replacement.

## State 27: Ui & Ux States

Instant         Update         &    Undo
Update the UI immediately and roll back gracefully if the server fails.
WHEN TO USE IT
Liking a post, checking a task checkbox, or toggling settings (Optimistic UI).
EXAMPLE / MOBILE APP
9:41                                    WHAT TO SHOW
1. Instant state toggle
My daily tasks                     V    Checkbox marks instantly without waiting for network.
Task List
2. Quick Undo prompt
A bottom floating snackbar with an immediate Undo button.
✓ Publish guide PDF                  3. Graceful rollback
Unchecks the box and alerts user if the server API rejects it.
Review security checklist        AVOID
• Freezing the UI for 500ms on every checkbox tap.
• Failing silently without rolling back state on network error.
• Forgetting to provide an Undo option for quick mis-clicks.
The user should quickly know:
"The app feels lightning-fast, and I can undo if I made
Task completed             Undo          a mistake."

Projects         Profile     Help

QUICK CHECK
Does the checkbox revert smoothly if the network request fails?
Test it: simulate 500 server response and confirm task unchecks with an error toast.
Always keep the previous state in memory until the server confirms success.

## State 28: Ui & Ux States

Undo        State
Let users easily reverse destructive actions within a timed window.
WHEN TO USE IT
Moving an email to trash, deleting a task, or removing an item.
EXAMPLE / MOBILE APP
9:41                                         WHAT TO SHOW
1. Instant action toast
Inbox                                   V    Confirms which item was moved or archived.
Inbox (12)
2. Prominent Undo trigger
A high-contrast blue action button inside the snackbar.
Google Play Console                        3. Visible timer
Your app update is now in review.          Gives users 6 to 10 seconds before permanent commit.
AVOID
• Interrupting routine deletions with annoying "Are you sure?"
popups.
• Hiding the Undo notification behind other screen layers.
• Auto-dismissing the Undo button after only 1 second.
Client Proposal moved Undo                   The user should quickly know:
to Trash              (6s)                   "I made a mistake, but I can restore it with a single
tap."
Projects         Profile            Help

QUICK CHECK
Does tapping Undo immediately restore the deleted item to its place?
Test it: tap "Undo (6s)" and verify the item reappears in the list.
Undo is far superior to annoying confirmation dialogs for routine actions.

## State 29: Ui & Ux States

Too     Many          Requests
Enforce security rate limits with a visible countdown timer.
WHEN TO USE IT
Repeated failed login tries, spamming OTP requests, or API rate limiting.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. Transparent reason
Two-factor login                     V     Explains rate limiting is a security measure to protect account.
2. Live countdown timer
Displays exact seconds remaining (e.g. Retry in 45s).
3. Auto-unlocking CTA
Button automatically re-enables when the timer reaches zero.
AVOID
Too Many Attempts                   • Silent lockouts where users click repeatedly without knowing
You entered an incorrect code 5 times.
why.
For security, please wait before trying   • Permanent lockouts with no reset pathway.
again.                   • Vague error messages like "System error occurred".
Retry in 45s
The user should quickly know:
"I need to wait a few seconds, and I know exactly when
I can retry."
Projects         Profile        Help

QUICK CHECK
Does the button automatically unlock once the countdown hits zero?
Test it: wait out countdown and verify button becomes active blue without page reload.
Include an alternative unlock route (e.g. 'Email login link') for locked users.

## State 30: Ui & Ux States

Waiting         in   Queue
Show real queue positions and estimated wait times during traffic peaks.
WHEN TO USE IT
High-demand flash drops, AI generation queues, or ticket checkouts.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Real queue position
Checkout queue                        V   Displays current spot in line (e.g. #14 of 80).
2. Realistic wait estimate
Calculates realistic wait time based on active throughput.
3. Reassurance to stay
Advises users to keep their browser tab open.
AVOID
• Fake spinning circles that pretend processing is instant.
You are in line!             • Losing a user's place in line if they accidentally refresh.
Position: #14 in line         • Jumping queue numbers randomly backward.
Estimated wait: ~45 seconds.
Keep my place in line               The user should quickly know:
"I am holding my place in line and will be served
automatically."

Projects          Profile       Help

QUICK CHECK
Does an accidental page refresh preserve the user's queue position?
Test it: refresh browser and check that session cookie retains queue spot #14.
Store queue tokens in session storage so reloads never lose queue place.

## State 31: Ui & Ux States

Old      Data      State
Indicate when displayed metrics are cached and offer an easy refresh.
WHEN TO USE IT
Cached analytics dashboards, financial rates, or offline read copies.
EXAMPLE / MOBILE APP
9:41                                       WHAT TO SHOW
1. Plain cache timestamp
Revenue stats                          V   States exactly when data was last retrieved.
2. Manual refresh button
An obvious one-tap button to bust cache and pull fresh data.
Cached: Last updated 25 mins ago       3. Critical data warning
Highlights stale data if numbers affect business decisions.
AVOID
• Presenting stale, cached metrics as real-time live truth.
$24,580.00                   • Hiding timestamps in deep secondary settings menus.
Data was cached at 2:15 PM.          • Disabling refresh buttons while users need fresh data.
Tap refresh to fetch real-time numbers.
The user should quickly know:
Refresh numbers now                   "This is a cached snapshot and I can refresh whenever
I need fresh data."

Projects         Profile        Help

QUICK CHECK
Does tapping refresh update both the timestamp and displayed numbers?
Test it: tap "Refresh numbers now" and check that timestamp updates to "Just now".
Highlight stale indicators prominently if financial transactions are involved.

## State 32: Ui & Ux States

Sync      State
Make cloud synchronization transparent, continuous, and reliable.
WHEN TO USE IT
Note taking apps, collaborative boards, and auto-saving cloud documents.
EXAMPLE / MOBILE APP
9:41                                    WHAT TO SHOW
1. Continuous status icon
Meeting notes                      V    Cloud icon showing Syncing, Synced, or Error.
Cloud Sync Indicators
2. Cloud vs local distinction
Distinguishes between local device save and remote cloud sync.
Syncing 2 edits...               3. Direct retry button
Allows users to trigger immediate re-sync if sync drops.
✓ All changes saved to cloud          AVOID
! Sync failed - tap to retry          • Claiming "Saved" when local edits haven't reached the server.
• Blocking typing or interaction while sync takes place.
Sync with cloud now
• Silently discarding edits when background sync fails.
The user should quickly know:
"I always know whether my changes are safely stored
in the cloud."

Projects         Profile       Help

QUICK CHECK
Can the user continue typing freely while background sync is occurring?
Test it: type rapidly while observing the cloud sync indicator.
Always keep a local IndexedDB backup so sync delays never cause data loss.

## State 33: Ui & Ux States

Multi-Step            Form
Show clear progress and preserve entered data across every step.
WHEN TO USE IT
Long workflows like loan applications, onboarding, or checkout wizards.
EXAMPLE / MOBILE APP
9:41                                        WHAT TO SHOW
1. Numbered progress indicator
Account setup                         V     Shows current step, total steps, and upcoming stages.
Step 2 of 4                    Auto-saved
2. Safe Back button
Allows users to revisit earlier steps without wiping answers.
Business Details                            3. Per-step auto-save
Confirms each completed step is stored immediately.
Company Name
VikasBuilds Studio                        AVOID
• Resetting all previous answers if the user taps "Back".
Business Category                           • Hiding how many steps remain in the overall flow.
Software & Apps                           • Forcing completion in a single sitting without draft save.
Save & continue to step 3              The user should quickly know:
"I know exactly where I am in the flow and how much is
Back to step 1
left."

Projects          Profile        Help

QUICK CHECK
Does clicking 'Back' retain every single previously entered value?
Test it: go back to Step 1 and verify all text fields remain filled.
Auto-save each step to the database so users can resume later from any device.

## State 34: Ui & Ux States

Accessibility                 State
Ensure clean readability, strong contrast, and full keyboard control.
WHEN TO USE IT
Meeting WCAG accessibility standards for screen readers, keyboard, and contrast.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. High contrast colors
Accessibility mode                   V    Minimum 4.5:1 text-to-background contrast ratio (WCAG AA).
Accessibility Checks
2. Large tap targets
Minimum 44x44px or 48x48px interactive touch boundaries.
Contrast Ratio: 4.8:1                   3. Descriptive screen reader labels
Exceeds WCAG AA standard                Full `aria-label` text for every icon and action button.
Touch Target: 48px                      AVOID
Meets mobile finger touch size          • Light gray text on white backgrounds that strains reading.
• Icon-only buttons with zero screen reader labels.
Accessible Button (48px)
• Trapping keyboard focus inside popups or modals.
The user should quickly know:
"Everyone can read, navigate, and use this interface
comfortably."

Projects         Profile         Help

QUICK CHECK
Can the entire screen be navigated and read aloud with a screen reader?
Test it: enable VoiceOver / TalkBack and verify every button is announced clearly.
Always provide descriptive aria-labels for icon-only action buttons.

## State 35: Ui & Ux States

Update         Required
Guide users smoothly to the app store for mandatory version upgrades.
WHEN TO USE IT
Breaking API deprecations, database schema changes, or critical security patches.
EXAMPLE / MOBILE APP
9:41                                      WHAT TO SHOW
1. Transparent upgrade reason
App update                            V   Explains why updating is required (e.g. security fix).
2. Direct App Store link
One tap opens the Play Store or App Store page directly.
3. Version & release highlights
Update Required                  Shows version number and bulleted improvements.
Version 2.4 contains critical
security updates. Please update to
AVOID
the latest version to keep using      • Letting the app crash abruptly without an update explanation.
VikasBuilds.                • Trapping users on a broken screen with no store download
Update on App Store                 link.
Read release notes
• Treating optional updates with disruptive mandatory lockouts.
The user should quickly know:
"I need to update my app, and one tap takes me
Projects           Profile       Help     straight to the store."
QUICK CHECK
Does the button open the store app directly to the download page?
Test it: tap "Update on App Store" and confirm store listing opens immediately.
Differentiate between optional 'Update available' banners and mandatory gates.
More things worth exploring
Find more free guides at vikasbuilds.com/resources →
