# Sweety – Blood Glucose Tracker

A full-stack web application for recording, managing, and monitoring daily blood glucose readings.

Sweety allows users to securely create accounts, record their glucose levels, manage reading history, and view reports to understand their glucose trends over time.

---

## Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- User-specific data access.

### 2. Glucose Reading Management
- Add new glucose readings.
- View reading history.
- Update existing readings.
- Delete readings.
- Four daily reading slots:
  - Morning fasting
  - After breakfast
  - After lunch
  - After dinner

### 3. Input Validation
- Glucose values must be whole numbers between 40 and 600 mg/dL.
- Only one reading is allowed per time slot per day.
- Maximum of four readings per day.
- Future reading dates are not allowed.
- Required fields and date formats are validated.

### 4. Reports and Analytics
- Overall glucose summary.
- Highest and lowest glucose readings.
- Average glucose level.
- Total number of readings.
- Daily report with summary and individual readings.
- Month-to-date report.
- Previous month report.
- Glucose trend visualization using Recharts.

### 5. Data Security
- Passwords are stored as bcrypt hashes.
- JWT authentication protects private endpoints.
- Each reading is associated with its user's ID.
- Users can access only their own glucose records.
- Database credentials and secrets are managed through environment variables.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, React Router, Axios |
| Charts | Recharts |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcryptjs |
| Testing | Jest |

---

## Application Architecture

The application follows a frontend-backend architecture.

```text
                 React Frontend
                       |
                       | Axios API Requests
                       |
                 Express Backend
                       |
                 Authentication
                  Middleware
                       |
                  API Routes
                       |
                   Controllers
                       |
                    Services
                       |
                  PostgreSQL
                       |
                 API Response
                       |
                 React Frontend
```

### Authentication Flow

1. A user registers or logs in.
2. The backend validates the credentials.
3. Passwords are verified using bcrypt.
4. A JWT token is generated after successful login.
5. The frontend stores the authentication token.
6. The token is sent with protected API requests.
7. Authentication middleware verifies the token and identifies the user.

---

## Project Structure

```text
sweety-glucose-tracker/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.middleware.js
│   │   │
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   │   ├── auth.routes.js
│   │   │   │   ├── auth.controller.js
│   │   │   │   ├── auth.service.js
│   │   │   │   └── auth.validation.js
│   │   │   │
│   │   │   ├── readings/
│   │   │   │   ├── reading.routes.js
│   │   │   │   ├── reading.controller.js
│   │   │   │   ├── reading.service.js
│   │   │   │   ├── reading.validation.js
│   │   │   │   └── reading.validation.test.js
│   │   │   │
│   │   │   └── reports/
│   │   │       ├── report.routes.js
│   │   │       ├── report.controller.js
│   │   │       ├── report.service.js
│   │   │       └── report.validation.js
│   │   │
│   │   ├── app.js
│   │   ├── server.js
│   │   └── seed.js
│   │
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── dashboard/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── readings/
│   │   │   └── reports/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## Prerequisites

Install the following before running the application:

- Node.js
- npm
- PostgreSQL
- Git

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Vikhnesh-Sathyan/sweety-glucose-tracker
cd sweety-glucose-tracker
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual public GitHub repository URL.

### 2. Database Setup

Open pgAdmin or PostgreSQL Query Tool.

Create the database:

```sql
CREATE DATABASE sweety_glucose;
```

Connect to the newly created database and execute:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE readings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,
    reading_date DATE NOT NULL,
    time_slot VARCHAR(30) NOT NULL,
    glucose_value INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT valid_time_slot CHECK (
        time_slot IN (
            'Morning fasting',
            'After breakfast',
            'After lunch',
            'After dinner'
        )
    ),

    CONSTRAINT valid_glucose_value CHECK (
        glucose_value BETWEEN 40 AND 600
    ),

    CONSTRAINT unique_daily_slot UNIQUE (
        user_id,
        reading_date,
        time_slot
    )
);
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=sweety_glucose
DB_USER=postgres
DB_PASSWORD=your_postgresql_password

JWT_SECRET=your_secret_key
```

Replace the placeholder values with your local PostgreSQL credentials and a secure JWT secret.

Start the backend development server:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

### 4. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your terminal. It is usually:

`http://localhost:5173`

---

## Demo Account

A demo account and sample readings can be created using the seed script.

From the backend directory, run:

```bash
npm run seed
```

Demo credentials:

| Field | Value |
|---|---|
| Email | demo@sweety.com |
| Password | Demo123 |

The seed script creates fictional sample glucose readings for demonstration purposes. These are not real patient records.

Users can also register their own accounts through the application.

---

## Automated Testing

The backend uses Jest for automated testing.

To execute the tests, navigate to the backend directory and run:

```bash
npm test
```

### Current Test Coverage

The reading validation module currently has 10 automated test cases covering:

- Acceptance of valid readings.
- Missing glucose values.
- Glucose values below the minimum limit.
- Glucose values above the maximum limit.
- Decimal glucose values.
- Future dates.
- Invalid time slots.
- Invalid date formats.
- Missing time slots.
- Invalid calendar dates.

These tests focus on the reading validation function.

---

## Application Assumptions

- Each user can record a maximum of four readings per day.
- Each reading slot can contain only one reading per day for each user.
- Accepted glucose values range from 40 to 600 mg/dL.
- Glucose values must be whole numbers.
- Future reading dates are not permitted.
- Date validation and reporting use the Asia/Kolkata timezone.
- Demo readings are fictional and intended only for testing and demonstration.

---

## Future Improvements

Potential improvements include:

- Additional automated API and integration tests.
- Enhanced reporting and filtering.
- More detailed glucose trend analytics.
- Docker-based application setup.
- Additional accessibility improvements.

---

## Author

**Vikhnesh Sathyan**

Full Stack Developer

