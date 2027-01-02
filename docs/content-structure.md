# Content and structure

Written by: Zeni (2jk7sr)
Project: PodSpace

## Content inventory

| Content | User question | Source | Kept up to date by | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Studio names and descriptions | Which studio suits my recording needs? | Studio records | Content editor | Home, Recording Studios, Studio details | written |
| Studio location and facilities | Where is the studio and what facilities does it offer? | Studio records | Content editor | Recording Studios, Studio details | planned |
| Capacity and hourly price | How many people can fit and how much does it cost? | Studio records | Content editor | Studio details | checked locally |
| Equipment | What recording equipment is available? | Equipment records | Content editor | Studio details, Equipment details | checked locally |
| Available time slots | When can I record? | Time slot records | Studio administrator | Studio details | further testing needed |
| Booking details and total price | What am I booking and how much will it cost? | Booking records | Booking system | Studio details, Confirmation | further development needed |
| Studio information and contact details | What is PodSpace and how can I contact it? | Project information | Content editor | About, Contact | written |

## Content model

| Collection | Implemented fields | Additional planned fields |
| --- | --- | --- |
| Recording Studios (clinics) | Name, slug, summary, day, start time, end time, capacity, hourly price, equipment, time slots | Location, facilities |
| Equipment | Name, slug, description, related studios | None |
| Time Slots | Recording studio, start date and time, booking places, label, related bookings | Duration |
| Bookings | Time slot, name, email, note, request ID, optional member relationship | Booking reference, session duration, total price |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Recording Studios and Time Slots | One-to-many |
| Time Slots and Bookings | One-to-many |
| Recording Studios and Equipment | Many-to-many |

**Our many-to-many:** A recording studio can have several pieces of equipment, and each piece of equipment can be available in several studios. Studio detail pages show the equipment available, while equipment detail pages show the studios offering it.

**Our drawing:**

The diagram represents the proposed content model, including planned fields.

![Our content model](content-model.png)

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduce PodSpace | Recording Studios, Studio details, About, Contact |
| Recording Studios | `/studios` | Browse and filter studios | Studio details |
| Studio details | `/studios/<slug>` | Show studio information and allow bookings | Equipment details, Confirmation |
| Equipment details | `/equipment/<slug>` | Describe equipment and show related studios | Studio details |
| About | `/about` | Explain the purpose of PodSpace | Recording Studios |
| Contact | `/contact` | Provide contact information | Home |

| Page that does not count | Address |
| --- | --- |
| Confirmation page | `/studios/<slug>/booked` |
| Privacy page | `/privacy` |
| Not-found page | Any non-existent address |

## Navigation labels

- **The words in our main menu:** Home, Recording Studios, About, Contact.
- **Why users will understand these words:** The labels are familiar and directly describe the content users are looking for.

## Each user task, step by step

**Task 1: Book a recording studio**

1. On the home page, select Recording Studios.
2. Browse the studios and select View studio details.
3. Check the studio's location, equipment, facilities, capacity and hourly price.
4. Select an available time slot and review the session duration and total price.
5. Enter made-up booking details and select Book this slot.
6. The confirmation page displays the saved booking and its details.

**Task 2: Find a suitable recording studio**

1. Open Recording Studios.
2. Apply the location, equipment and budget filters.
3. Browse the matching studios and select View studio details.
4. Review the studio information and equipment.
5. Choose a studio that meets the recording requirements.

## Implementation status

R2, R4, R5 and R6 have been implemented, tested locally and submitted in pull requests #5, #8, #7 and #9.

Online data entry and preview verification are pending access to the online Payload CMS and Vercel previews.
