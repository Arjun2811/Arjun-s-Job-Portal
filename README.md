# Job Portal Project

A full-stack job portal web application built with Node.js and Express. It supports two types of users — **Recruiters** and **Job Seekers** — with separate flows for posting jobs and applying to them.

## Features

### Recruiter
- Register and log in with email and password
- Post new jobs with a company logo upload
- View all jobs posted by them
- Update existing job listings
- Delete job listings
- View all applicants for a specific job

### Job Seeker
- Browse all available job listings
- Search jobs by keyword
- View job details
- Apply to a job by submitting name, email, contact number, and resume (PDF upload)

### General
- Last visit cookie shown to returning users
- Session-based authentication for recruiters
- Server-side form validation
- Confirmation email sent to applicant after successfully applying to a job

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (ES Modules) |
| Framework | Express.js v5 |
| Templating | EJS + express-ejs-layouts |
| File Uploads | Multer |
| Validation | express-validator |
| Sessions | express-session |
| Cookies | cookie-parser |
| Styling | Bootstrap 5 |
| Data Storage | In-memory (no database) |

## Project Structure

```
Job Portal Project/
├── index.js                          # Express app setup and routes
├── server.js                         # Entry point (starts server)
├── public/
│   ├── Delete.js                     # Frontend JS for delete confirmation
│   ├── Update.js                     # Frontend JS for update flow
│   └── Images/                       # Uploaded logos and resumes
├── src/
│   ├── Controller/
│   │   ├── Common.Controller.js      # Landing page
│   │   ├── User.Controller.js        # Job seeker actions
│   │   └── Recruiter.controller.js   # Recruiter actions
│   ├── Middlewares/
│   │   ├── Auth.Middleware.js        # Session-based auth guard
│   │   ├── File_upload.Middleware.js # Multer config
│   │   ├── LastVisit.Middleware.js   # Last visit cookie
│   │   ├── RecruiterValidation.Middleware.js  # Recruiter form validation
│   │   └── ApplicantValidation.Middleware.js  # Applicant form validation
│   ├── Models/
│   │   ├── Job.Modal.js              # In-memory job data and methods
│   │   └── Recruiter.Model.js        # In-memory recruiter data and methods
│   └── views/
│       ├── layouts/layout.ejs        # Shared layout
│       ├── landing-page.ejs
│       ├── list-all-jobs.ejs
│       ├── job-details.ejs
│       ├── new-job.ejs
│       ├── update-job.ejs
│       ├── user-login.ejs
│       ├── user-register.ejs
│       ├── all-applicants.ejs
│       └── 404.ejs
```

## Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Landing page |
| GET | `/jobs` | All job listings |
| GET | `/job/:id` | Job details |
| POST | `/apply/:id` | Apply to a job |
| POST | `/search` | Search jobs |
| GET | `/register` | Recruiter registration page |
| POST | `/register` | Submit registration |
| GET | `/login` | Recruiter login page |
| POST | `/login` | Submit login |
| GET | `/postjob` | New job form (auth required) |
| POST | `/job` | Create new job (auth required) |
| POST | `/job/delete/:id` | Delete a job (auth required) |
| GET | `/job/update/:id` | Update job form (auth required) |
| POST | `/job/update/:id` | Submit job update (auth required) |
| GET | `/job/applicants/:id` | View applicants (auth required) |
| GET | `/logout` | Log out recruiter |

## Getting Started

### Prerequisites
- Node.js v18+

### Installation

```bash
npm install
```

### Run

```bash
node server.js
```

The app will start on `http://localhost:3000` (or whichever port is configured in `server.js`).

## Email Confirmation

When a job seeker successfully applies to a job, the app automatically sends a confirmation email to the applicant's email address using **Nodemailer**.

- **Service:** Gmail (via SMTP)
- **Trigger:** Immediately after a successful job application (`POST /apply/:id`)
- **Email content:** A plain-text "Thank you for submitting the application" message
- **Implementation:** `sendMail.js` exports a `sendmail(email)` function which is called inside `UserController.postApplyjob()`

### Setup

The Gmail credentials are hardcoded in `sendMail.js`. To use your own Gmail account:

1. Enable **2-Step Verification** on your Google account
2. Generate an **App Password** (Google Account > Security > App Passwords)
3. Replace the `user` and `pass` fields in `sendMail.js`:

```js
auth: {
    user: "your-email@gmail.com",
    pass: "your-app-password"
}
```

> Note: Never commit real credentials to version control. Move them to environment variables before deploying.

## Notes

- Data is stored **in-memory** — all jobs and recruiter accounts reset when the server restarts.
- Uploaded files are saved to `public/Images/`.
