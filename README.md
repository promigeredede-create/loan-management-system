# Loan Management System (Backend)

A production-style **Loan Management System Backend** built using **Node.js, Express, TypeScript and MongoDB**.

The system manages the complete lending lifecycle including borrower onboarding, Business Rule Engine (BRE) validation, loan application processing, sanction, disbursement, repayment collection and role-based dashboards.

---

# Getting Started

## Clone Repository

```bash
git clone <repository-url>

cd loan-management-system
```

---

## Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory.

```
PORT=5000

NODE_ENV=development

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

JWT_EXPIRES_IN=7d
```

Example:

```
MONGODB_URI=mongodb://localhost:27017/loan-management-system
```

---

# Seed Demo Users

The project includes a seed script which creates one user for every role.

Run

```bash
npm run seed
```

The script is idempotent and can safely be executed multiple times.

---

# Run Project

Development

```bash
npm run dev
```

Production

```bash
npm run build

npm start
```

---

# Swagger Documentation

After starting the server

```
http://localhost:5000/api-docs
```

---

# Demo Credentials

| Role         | Email                                               | Password     |
| ------------ | --------------------------------------------------- | ------------ |
| Admin        | [admin@lms.com](mailto:admin@lms.com)               | password@123 |
| Borrower     | [borrower@lms.com](mailto:borrower@lms.com)         | password@123 |
| Sales        | [sales@lms.com](mailto:sales@lms.com)               | password@123 |
| Sanction     | [sanction@lms.com](mailto:sanction@lms.com)         | password@123 |
| Disbursement | [disbursement@lms.com](mailto:disbursement@lms.com) | password@123 |
| Collection   | [collection@lms.com](mailto:collection@lms.com)     | password@123 |

---

## Features

### Authentication

- JWT Authentication
- Role Based Authorization
- Secure Password Hashing (bcrypt)
- Protected APIs

### Borrower Flow

- User Registration & Login
- Personal Details Submission
- Business Rule Engine (BRE) Validation
- Salary Slip Upload
- Loan Configuration
- Loan Application Submission

### Internal Employee Modules

- Sales Dashboard
- Sanction Dashboard
- Disbursement Dashboard
- Collection Dashboard
- Admin User Management

### Loan Management

- Loan Creation
- Loan Sanction / Rejection
- Loan Disbursement
- Payment Collection
- Automatic Outstanding Calculation
- Auto Loan Closure after Full Repayment

### Additional Features

- File Uploads using Multer
- Swagger API Documentation
- Zod Validation
- Centralized Error Handling
- Logging
- Modular Architecture

---

# Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- Zod
- Multer
- Swagger

---

# Loan Workflow

```
Borrower Signup
        │
        ▼
Personal Details
        │
        ▼
BRE Validation
        │
        ▼
Salary Slip Upload
        │
        ▼
Loan Configuration
        │
        ▼
Submit Application
        │
        ▼
Sales Team
        │
        ▼
Sanction Team
        │
     Approved?
    /         \
  Yes         No
   │           │
   ▼           ▼
Disbursement  Rejected
      │
      ▼
Collections
      │
      ▼
Loan Closed
```

---

# Business Rules

### BRE Rules

The Business Rule Engine validates borrower eligibility before allowing loan application submission.

Current checks include:

- Minimum Age
- Valid PAN Number
- Employment Status
- Monthly Salary

---

### Loan Rules

- Loan Amount: ₹50,000 – ₹5,00,000
- Tenure: 30 – 365 Days
- Interest Rate: 12% (Fixed)
- Simple Interest Formula

```
SI = (P × R × T) / (365 × 100)
```

---

# API Modules

## Authentication

- Register
- Login
- Current User

## Users

- Employee Creation
- Profile

## Applications

- Save Personal Details
- Upload Salary Slip
- Submit Loan Application
- Fetch Applications

## Loans

- Get Loan Details
- Sanction Loan
- Reject Loan
- Disburse Loan

## Payments

- Record Payment
- Payment History

## Dashboards

- Sales
- Sanction
- Disbursement
- Collection

---

# Screenshots

Add screenshots here before submission.

```
docs/

login.png

borrower-dashboard.png

sales-dashboard.png

sanction-dashboard.png

collection-dashboard.png

swagger.png
```

Example

```
![Login](docs/login.png)

![Borrower Dashboard](docs/borrower-dashboard.png)

![Swagger](docs/swagger.png)
```

---

# Testing

```
npm test
```
---

# Notes

- The repository does **not** contain any database credentials.
- Configure your own MongoDB connection string in the `.env` file.
- The seed script creates all required demo users automatically.
- Uploaded salary slips are stored locally under the `uploads/` directory.

---

Developed using **Node.js**, **Express**, **TypeScript**, and **MongoDB**.
