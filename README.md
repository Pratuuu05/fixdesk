# FixDesk
A MERN complaint tracker for hostels, colleges and offices, so complaints don't get lost in chats.

## Features
- Create, view, edit and delete tickets
- Status tracking: Open, In Progress, Resolved
- Category and priority
- Search by title, filter by status and priority
- Dashboard counts
- Validation and error handling

## Tech Stack
React (Vite), Axios, Node.js, Express, MongoDB, Mongoose

## Architecture
React → Axios → Express routes → controllers → Mongoose → MongoDB

## Setup
Requires Node.js and a running MongoDB.

```
git clone https://github.com/Pratuuu05/fixdesk.git
cd fixdesk/server
npm install
```
Copy `.env.example` to `.env`, then run `npm run dev`.

In a second terminal:
```
cd fixdesk/client
npm install
npm run dev
```
Open http://localhost:5173

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/tickets | List, search, filter |
| POST | /api/tickets | Create |
| PUT | /api/tickets/:id | Update |
| DELETE | /api/tickets/:id | Delete |

## Screenshots
![Dashboard](screenshots/dashboard.png)
![Filter](screenshots/filter.png)

## AI Development Experience
I used Code0 (CodeZero) for understanding, code review and a component. I also used Claude for step-by-step guidance and much of the initial code. See [AI_NOTES.md](AI_NOTES.md).

## Known Limitations
- No login or user roles
- No pagination
- No automated tests (manual testing only)
- API URL is hardcoded for local use