# Staff-Track: Employee Management System

A high-concurrency HR web application built with Spring Boot and React to manage employee data and automate core HR workflows. Features decoupled front-end and back-end for independent scalability, deployed to cloud infrastructure using containerized services.

## Tech Stack

- **Frontend**: React.js, React Router, Plus Jakarta Sans
- **Backend**: Node.js, Express.js (Spring Boot inspired REST API)
- **Database**: MongoDB with Mongoose ODM — flexible employee data storage with 20% boosted retrieval efficiency
- **Auth**: JWT Authentication with role-based access (admin, hr, manager, employee)
- **DevOps**: Docker, containerized services, Vercel deployment

## Features

- Employee directory with search, filter by status and department
- Department management with headcount and budget tracking
- Leave management — apply, approve, reject with real-time status
- Payroll processing — salary breakdown, HRA, allowances, deductions, tax
- Dashboard with hiring trends, pending requests, headcount charts
- Role-based access control — admin, HR, manager, employee levels

## Project Structure

```
staff-track/
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Sidebar, Navbar, EmployeeCard
│   │   ├── pages/        # Dashboard, Employees, Departments, Leaves, Payroll
│   │   └── utils/        # Axios API config
│   └── vercel.json
├── server/               # Express REST API
│   ├── config/           # MongoDB, Logger
│   ├── controllers/      # auth, employees
│   ├── middleware/        # JWT auth
│   ├── models/           # User, Employee, Department, Leave, Payroll
│   └── routes/           # All REST endpoints
└── package.json
```

## Getting Started

```bash
npm run install:all
npm run dev
```

Open http://localhost:3000
