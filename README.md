# MUT Shuttle Bus System

A full-stack university shuttle booking and management system, built as a group project for the **Database System** course at Mahanakorn University of Technology (MUT).

Passengers book seats and receive a QR ticket, drivers run their daily trips and scan tickets, and admins manage staff, users, routes and screen-level permissions.

> ภาษาไทย: [docs/README.th.md](docs/README.th.md)

## Features

- **3 user roles:** passenger, driver and admin, each with its own screens
- **Seat booking** with boarding / drop-off stop selection and booking-rule validation
- **Digital QR ticket** and QR scanning for check-in
- **Smart check-in lock:** tickets can only be checked in after the driver starts the trip
- **Driver dashboard:** daily trips, start / complete trip, passenger list per stop, trip summary with no-shows
- **Dynamic RBAC:** admins edit which role can access which screen without changing code
- **Route and stop management**, plus multi-route connection planning
- **Relational database:** 13 Oracle tables (see `server/schema.sql`)

## Screenshots

| Passenger dashboard | Admin console |
|---|---|
| ![Passenger dashboard](docs/screenshots/passenger-dashboard.png) | ![Admin console](docs/screenshots/admin-console.png) |

| Dynamic RBAC | Route management |
|---|---|
| ![Dynamic RBAC](docs/screenshots/dynamic-rbac.png) | ![Route management](docs/screenshots/route-management.png) |

## Tech Stack

| Layer | Technology |
|---|---|
| Client | React 19, TypeScript, Vite, Tailwind CSS |
| Server | Node.js, Express |
| Database | Oracle Database (`oracledb`) |
| Other | `qrcode.react` for QR tickets |

## Project Structure

```text
client/    React front end (src/components, src/services/api.ts)
server/    Express REST API, Oracle connection, schema.sql, report queries
docs/      Thai documentation and screenshots
```

## Getting Started

### 1. Database
Run `server/schema.sql` in Oracle SQL Developer (F5) to create the 13 tables and seed data.

### 2. Server
```bash
cd server
cp .env.example .env     # then fill in your own Oracle credentials
npm install
node server.js           # http://localhost:5000
```

### 3. Client
```bash
cd client
npm install
npm run dev              # http://localhost:3000
```

The client falls back to built-in demo data if the server is not running.

### Demo accounts (seed data)

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `password123` |
| Driver | `driver.wichai` | `password123` |
| Passenger | `student.mut` | `password123` |

These are demo-only accounts created by the seed script.

## Team

7-member group project for the Database System course.

**UI mockup & front-end screens** (3 members, built collaboratively with AI assistance via Google AI Studio):
- Kittipat C.
- Rattaphumin K.
- Voramate N.

**Other members (4):** worked on the remaining parts of the project.

## Notes

The UI mockup was built collaboratively by three members using Google AI Studio, then iterated together. Database design and other parts were handled by the remaining team members.
