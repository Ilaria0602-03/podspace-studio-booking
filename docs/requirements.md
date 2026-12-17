# Requirements
Written by: Ilaria (Research and Testing), with contributions from all team members
Project: PodSpace
Team code: T16-U9JV
What the site must do, written so that someone else can check it. Each requirement expresses a need of
your users, and has a check that passes or fails on the live site. Add a row per requirement.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per requirement. Cover both of your user tasks first, then accessibility,
privacy and speed. The five columns:
- **Id:** R1, R2 and so on. A number is never used again.
- **Requirement:** who can do what, under which condition. It names no product.
- **Serves:** the task or the need behind it, in the words of the user or the organisation, with
  the evidence it rests on, or how you will collect it.
- **Check:** the page, the action and the exact result on the live site, so that another person can
  run the check without asking you.
- **Result:** "passed" with the date you checked it on the live site, or "not yet" with what is
  missing, for example "not yet: not built".

A requirement says what the site must do. Ask of each line: can the same outcome be reached in a
different way? "A user can see which events are full" is a requirement, because a "Full" label and
"0 seats left" both reach it. "A red Full label on the button" is one way of building it.

**Example of one row:** R1. Requirement: a user can reserve one seat at an event that still has
seats, with a name and an e-mail address, and sees a confirmation that says the reservation is
saved. Serves: reserving a seat; the events coordinator needs to know before each event how many
people are coming. Check: on `/events`, open "Meet the author" and reserve a seat with made-up
details: the confirmation says the reservation is saved, and the reservation is listed in `/admin`.
Result: not yet: the reservation is listed in `/admin`, but the confirmation does not say that it
is saved.

</td></tr></table>

| Id | Requirement | Serves | Check | Result |
| --- | --- | --- | --- | --- |
| R1 | A podcaster can book an available recording studio by selecting a date and a predefined time slot with a fixed duration, using test details, and sees a confirmation that the booking has been saved | The primary transactional task. Users need to secure a recording space for their session. Evidence: to collect through conversations with potential podcasters and the first usability test. | On the live site's booking page, select an available studio, date and predefined time slot, enter made-up booking details and confirm. The confirmation shows that the booking is saved and displays the selected studio and booking details. | not yet: not built |
| R2 | A user cannot book a time slot that is already fully booked, and can identify which time slots are still available. | Users need to avoid unsuccessful bookings and know when a studio can be booked. Studio owners need to avoid overlapping reservations. Evidence: to collect through user research and testing of the booking process. | On the live site's booking page, fill a time slot with test bookings and try to book it again. The additional booking is refused, no duplicate booking is saved, and the user can identify the available slots. | not yet: not built |
| R3 | A podcaster can find studios that match their chosen location, equipment needs and budget. | The secondary informational task. Users need to narrow down the available studios according to their practical requirements. Evidence: to collect through interviews or short conversations with potential users. | On the live site's studio listing page, search for a location and apply equipment and price criteria. The results contain only studios matching the selected criteria. | not yet: not built |
| R4 | Before choosing a studio, a user can find its location, available equipment, facilities, capacity and hourly price. | Users need enough information to decide whether a studio is suitable before booking. Evidence: to collect by asking potential users which information they need before making a booking. | Open a studio's details page. Check that its location, equipment, facilities, capacity and hourly price are visible. | not yet: not built |
| R5 | Before confirming a booking, a user can see the selected date, time slot, fixed duration and total price. | Users need to understand the practical details and cost of a session before committing to a booking. Evidence: to collect during the first usability tests. | On the booking page, select a studio, date and predefined time slot. Before confirming, check that all booking details, including the fixed duration and the correct total price, are displayed. | not yet: not built |
| R6 | After booking, a user can find a confirmation showing the studio, date, time slot, fixed duration and total price. | Users need clear proof of what they have booked and when the session takes place. Evidence: to collect by asking potential users what information they expect in a booking confirmation. | Complete a test booking and open the confirmation page. Check that all booking details match the selections made. | not yet: not built |
| R7 | A user can complete the booking form using only a keyboard, can always identify the focused field or control, and can identify every form field through its visible label | Users with different access needs must be able to complete the primary task. Evidence: accessibility review and keyboard testing by the team. | On the live site's booking page, complete a booking using only the keyboard. Check that focus is always visible, the controls can be reached and operated, and every field has a visible label. | not yet: not built |
| R8 | A user can use the main studio-search and booking pages on both a desktop screen and a narrow mobile screen without losing access to their content or actions. | Users may access the service from different devices. Evidence: to collect by observing users and testing the site at different screen widths. | Open the studio listing, studio details and booking pages at desktop width and narrow mobile width. Check that content is readable and that search, selection and booking controls remain usable. | not yet: not built |
| R9 | A user can complete a test booking without being asked to provide real personal or payment information. | The project must use test data only and must not collect real personal data or payments. | Start a booking on the live site and inspect the form. Confirm that it accepts made-up details and does not request payment information or real personal data. | not yet: not built |
| R10 | A user can access the main studio listing and booking pages without excessive loading delays. | Users need to find and book a studio without unnecessary waiting. | On the live site, open the studio listing and booking pages and use Lighthouse to check their performance. | not yet: needs to be tested on the live site |
