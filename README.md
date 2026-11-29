# Employee Management System

A responsive Employee Management System built using **React.js, Axios, and JSON Server**. This application allows users to manage employee records through CRUD operations.

## Features

- View all employees
- Add new employees
- Update employee details
- Delete employee records
- Search employees by name
- Dashboard with employee statistics
- Responsive user interface

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| JavaScript | Application logic |
| Axios | API requests |
| JSON Server | REST API |
| Bootstrap | UI styling |
| CSS | Custom styling |

## Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/amarnathupadhyay175-oss/Employee-Management-System.git
```

### 2. Open the Project Folder

```bash
cd Employee-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start JSON Server

```bash
npx json-server api/emp.json --port 3000
```

### 5. Start React Application

Open another terminal and run:

```bash
npm run dev
```

## API Endpoint

```text
http://localhost:3000/employees
```

## CRUD Operations

| Method | Operation | Endpoint |
|---|---|---|
| GET | Fetch employees | `/employees` |
| POST | Add employee | `/employees` |
| PUT | Update employee | `/employees/:id` |
| DELETE | Delete employee | `/employees/:id` |

## Developer

**Amarnath Upadhyay**

- GitHub: [amarnathupadhyay175-oss](https://github.com/amarnathupadhyay175-oss)
- LinkedIn: [Amarnath Upadhyay](https://linkedin.com/in/amarnath-upadhyay-381675347)
- Email: [amarnathupadhyay175@gmail.com](mailto:amarnathupadhyay175@gmail.com)
