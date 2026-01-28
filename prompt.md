Home Page Requirements

The homepage should:

Hero section with a strong cyber vibe

Short description of ShadowLabs

Button: Start Learning

Button: Explore Rooms

Progress preview (locked/unlocked rooms)

Animated terminal preview

Dark mode by default

📚 Introduction & Learning Section (Before Rooms)
🔹 Learn First, Hack Later

Before accessing rooms, users start in a Learning Hub.

This section teaches all commands and concepts needed for the challenges.

Topics:

Linux basics (ls, cd, cat, grep, find)

File permissions

Networking basics

HTTP & requests

SQL basics

Encoding & hashing

OSINT fundamentals

UI:

Interactive terminal

Copy/paste command blocks

Command explanations

Mini quizzes

🧪 Rooms System

Each room:

Has its own folder

Contains fake data, mock users, simulated servers

Includes story + objective

Difficulty increases gradually

🧩 Rooms Ideas (10 Total)
🟢 Room 01 – Linux Bootcamp

Difficulty: Easy
Goal: Learn Linux commands
Tasks:

Navigate directories

Read hidden files

Find a flag using grep

🟢 Room 02 – OSINT Hunter

Difficulty: Easy
Scenario: Investigate a fake person
Tasks:

Search social media

Analyze fake profiles

Find leaked info

🟡 Room 03 – Secure the Bank

Difficulty: Medium
Scenario: A bank website under attack
Tasks:

Identify weak passwords

Analyze fake logs

Harden security (UI simulation)

🟡 Room 04 – SQL Injection Lab

Difficulty: Medium
Scenario: Break into a bank database
Tasks:

Inject payloads into login form

Dump fake user tables

Bypass authentication

🟡 Room 05 – Authentication Bypass

Difficulty: Medium
Scenario: Weak login system
Tasks:

Inspect cookies

Modify headers

Access admin dashboard

🟠 Room 06 – File Forensics

Difficulty: Medium-Hard
Scenario: Analyze stolen files
Tasks:

Decode base64

Inspect metadata

Recover hidden messages

🔴 Room 07 – XSS Playground

Difficulty: Hard
Scenario: Vulnerable comment system
Tasks:

Inject scripts

Steal fake session cookies

Trigger alerts

🔴 Room 08 – API Abuse

Difficulty: Hard
Scenario: Exposed API endpoints
Tasks:

Enumerate endpoints

Abuse rate limits

Access unauthorized data

🔴 Room 09 – Social Engineering

Difficulty: Hard
Scenario: Human is the vulnerability
Tasks:

Analyze emails

Detect phishing

Craft fake scenarios

🟣 Room 10 – Full Simulation

Difficulty: Expert
Scenario: Full company environment
Tasks:

OSINT → Exploit → Privilege escalation

Combine everything learned

Capture final flag

🎨 Design Rules

Dark cyber theme

Clean spacing

No clutter

Each room visually unique

Smooth animations

Terminal-style UI

Accessibility friendly

🧩 Future Enhancements (Not Now)

Backend API

Real terminal execution

Authentication system

Leaderboards

Badges & achievements

Multiplayer rooms

CTF mode

📦 GitHub Repo Description

ShadowLabs is a frontend-first cybersecurity training platform inspired by TryHackMe.
It offers interactive rooms, realistic hacking scenarios, and a clean modern UI designed for scalability and real-world simulations.

⭐ Why This Project Matters

Shows frontend mastery

Shows cybersecurity understanding

Highly scalable

Perfect portfolio centerpiece

Recruiter-friendly

🧠 Author

Built with passion for cybersecurity, learning, and clean architecture.

🔥 Hack smart. Learn deep. Build clean


│
├── public/
│   └── assets/
│
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── RoomCard/
│   │   ├── Terminal/
│   │   ├── ProgressBar/
│   │   └── Modal/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Learn/
│   │   ├── Rooms/
│   │   ├── RoomDetails/
│   │   └── Profile/
│   │
│   ├── rooms/
│   │   ├── room-01-linux-basics/
│   │   ├── room-02-osint/
│   │   ├── room-03-bank-security/
│   │   ├── room-04-sql-injection/
│   │   ├── room-05-auth-bypass/
│   │   ├── room-06-file-forensics/
│   │   ├── room-07-xss/
│   │   ├── room-08-api-abuse/
│   │   ├── room-09-social-engineering/
│   │   └── room-10-full-simulation/
│   │
│   ├── data/
│   │   ├── rooms.json
│   │   └── users.json
│   │
│   ├── styles/
│   └── utils/