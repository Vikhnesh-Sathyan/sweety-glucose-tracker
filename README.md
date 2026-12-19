
# Sweety - Blood Glucose Tracker

Sweety is a full-stack web application that helps users record, manage, and monitor their blood glucose readings.

Users can create an account, log in securely, add glucose readings, manage their records, and view reports to understand their glucose trends.

## Tech Stack

### Frontend
- React
- React Router
- Axios
- Recharts
- CSS

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcryptjs

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.

### Glucose Readings
- Add, view, update, and delete glucose readings.
- Four reading slots per day:
  - Morning fasting
  - After breakfast
  - After lunch
  - After dinner

### Validation
- Glucose values must be between 40 and 600 mg/dL.
- Only one reading per time slot per day.
- Maximum of four readings per day.
- Future dates are not allowed.

### Reports
- Overall glucose summary.
- Highest and lowest readings.
- Average glucose level.
- Daily report.
- Month-to-date report.
- Previous month report.
- Glucose trend chart.

### Data Security
- Each user's readings are stored separately.
- Users can access only their own glucose records.

## Project Structure

```text
sweety-glucose-tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── readings/
│   │   │   └── reports/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── seed.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── dashboard/
│   │   ├── features/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

## Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL

## Database Setup

1. Open pgAdmin or PostgreSQL Query Tool.
2. Create a database:

```sql
CREATE DATABASE sweety_glucose;
```

3. Connect to the `sweety_glucose` database.
4. Create the tables:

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
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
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

## Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file inside the backend folder using the following variables:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sweety_glucose
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your local PostgreSQL password and a secret key.

4. Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

## Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your terminal (usually `http://localhost:5173`).

## Demo Account

A sample demo account can be created using the backend seed script.

From the backend folder, run:

```bash
npm run seed
```

Demo credentials:

| Field | Value |
|---|---|
| Email | demo@sweety.com |
| Password | Demo123 |

The seed script creates fictional sample glucose readings for demonstration purposes. These are not real patient records.

New users can also register through the application. Their accounts and glucose readings are stored in PostgreSQL and associated with their user IDs.

## Assumptions

- Each user can record a maximum of four glucose readings per day.
- Each reading slot can have only one reading per day for each user.
- Glucose values are accepted between 40 and 600 mg/dL.
- Future reading dates are not allowed.
- Date validation and reporting use the Asia/Kolkata timezone.

## Security Notes

- Passwords are stored as bcrypt hashes.
- JWT authentication protects private API routes.
- User-specific database queries ensure data isolation.
- Environment variables are used for database credentials and JWT secrets.

## Author

Vikhnesh Sathyan
