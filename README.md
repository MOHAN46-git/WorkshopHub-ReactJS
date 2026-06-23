# WorkshopHub

A modern React JS-based Workshop Registration & Confirmation Application developed for the Naan Mudhalvan Internship Program.

---

## Project Overview

WorkshopHub is a responsive web application designed to simplify workshop registrations for educational institutions and training organizations.

The application allows participants to register for workshops, prevents duplicate registrations, displays participant records, and provides instant confirmation messages.

---

## Features

### Registration Form

Users can:

- Enter Full Name
- Enter Email Address
- Enter Phone Number
- Select Workshop

---

### Participant Management

The application:

- Stores participant records
- Displays registered participants
- Updates registration count dynamically

---

### Duplicate Prevention

The system validates participant emails and prevents duplicate registrations.

---

### Confirmation Message

After successful registration:

- Confirmation message is displayed
- Participant record is stored

---

### Local Storage

Participant data is stored using Browser Local Storage.

Benefits:

- No backend required
- Data persists after page refresh
- Fast and lightweight

---

## Technologies Used

| Technology | Purpose |
|------------|----------|
| React JS | Frontend Development |
| JavaScript | Application Logic |
| CSS3 | Styling |
| HTML5 | Structure |
| Local Storage | Data Persistence |
| Vite | Development Environment |

---

## Project Structure

src/

├── components/

│ ├── Navbar.jsx

│ ├── Hero.jsx

│ ├── RegistrationForm.jsx

│ ├── ParticipantList.jsx

│ ├── StatsCards.jsx

│ └── Footer.jsx

│

├── pages/

│ └── Home.jsx

│

├── styles/

│ └── app.css

│

├── App.jsx

└── main.jsx

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to project folder:

```bash
cd workshophub
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

## Future Enhancements

- Firebase Integration
- Email Confirmation System
- Search Participants
- Export Participant List
- Admin Dashboard

---

## Author

Mohanapriyan

Naan Mudhalvan Internship Program

React JS Project

2026