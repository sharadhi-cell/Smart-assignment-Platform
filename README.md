# smart-assignment-platform
# Smart Web-Based Assignment Platform

## Project Description

A MERN stack web application designed to simplify academic assignment management and quiz-based evaluation. The platform provides a digital environment for teachers and students to manage academic assessments.

## Problem Statement

Traditional assignment management and manual evaluation can be time-consuming. This application aims to streamline assignment submission, assessment and performance tracking through a centralized web platform.

## Features

- Student and teacher registration and login
- Role-based dashboards
- Assignment creation and submission
- Quiz creation and participation
- Automated quiz scoring
- Performance analytics
- MongoDB-based data storage

## Technology Stack

- Frontend: React.js, Vite, HTML and CSS
- Backend: Node.js and Express.js
- Database: MongoDB and Mongoose
- Development tools: Visual Studio Code, Git, GitHub and Code0

## Application Architecture

React Frontend → Express REST APIs → Node.js Backend → Mongoose → MongoDB

The frontend handles user interaction, while the backend processes requests, implements application logic and communicates with the database.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Community Server
- Git

### Clone the Repository

```bash
git clone https://github.com/sharadhi-cell/Smart-assignment-Platform.git
cd Smart-assignment-Platform
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/smart_assignment
JWT_SECRET=your_secure_random_secret
PORT=5000
```

Ensure MongoDB is running and execute:

```bash
npm run dev
```

### Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## AI Development Experience — Code0

The Frigga Code0 VS Code extension was used to review the existing application and plan targeted improvements. OpenRouter was used during the planning process.

### Activity 1: Database Integration

Code0 reviewed database connection handling and recommended starting the Express server only after a successful MongoDB connection.

Independent verification: The application was successfully connected to a local MongoDB instance. The proposed startup-order improvement requires further verification.

### Activity 2: Authentication and Input Validation

Code0 identified opportunities to improve email validation, password-length validation and user-role validation.

Outcome: A targeted authentication improvement plan was prepared. Implementation and regression testing require further verification.

### Activity 3: Quiz Evaluation and Validation

Code0 reviewed quiz submission logic and reported implementing answer-count and answer-index validation.

The suggested test cases included:

- Correct answers producing a full score.
- Invalid answer indexes returning an HTTP 400 response.
- Incorrect answer counts returning an HTTP 400 response.

Outcome: Code0 reported completing the modification. Independent execution of these test cases remains pending.

## Testing and Verification

The following were successfully verified during local setup:

- Backend dependency installation.
- Express server startup on port 5000.
- MongoDB database connection.
- React development server startup.
- Application homepage rendering.

Automated testing was attempted through Code0 but could not complete because the command was executed from the repository root, which does not contain a package.json file.

## Known Limitations

- Complete end-to-end workflow testing is pending.
- Automated API and quiz test execution is pending.
- Dependency security warnings require further review.
- Compatibility of quiz validation with all question formats requires verification.
- The application has been demonstrated in a local development environment.

## Screenshots

Application and Code0 development screenshots are available in the screenshots directory, if included.

## Acknowledgements

This project builds upon the existing Smart Assignment Platform repository:

https://github.com/sohel-hussain339/smart-assignment-platform

Credit is retained for the original contributors. The assessment work focuses on local environment configuration, Code0-assisted development review and targeted application improvements.

## Author — Assessment Submission

Balasamudram Venkata Sharadhi

Submitted for the Frigga Cloud Labs Software Developer Intern technical assessment.