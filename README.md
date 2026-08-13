# Applicant Tracker

A candidate management application built with **React** and **TypeScript**.

The project provides a simple interface for creating, updating, filtering, and tracking job applicants throughout different stages of a recruitment process.

The application focuses on structured state management, reusable components, form validation, persistent browser storage, and practical CRUD operations.

## Features

* Add new applicants
* Edit existing applicant information
* Delete applicants
* Track candidate recruitment status
* Search applicants
* Filter candidates by status
* Form validation
* Persistent data using `localStorage`
* Responsive interface
* Reusable React components
* Typed application data with TypeScript

## Tech Stack

* **React**
* **TypeScript**
* **Vite**
* **Zod**
* **CSS**
* **LocalStorage API**

## Core Functionality

The application allows users to manage candidates through a simple recruitment workflow.

Each applicant contains structured information that can be created, modified, and removed through the interface.

Candidates can also be assigned different statuses to represent their current stage in the hiring process.

Example workflow:

```text
Applied
   ↓
Interview
   ↓
Technical Interview
   ↓
Offer
   ↓
Hired
```

Applicants can also be rejected during the recruitment process.

## CRUD Operations

The project implements the main CRUD operations:

### Create

Users can add new applicants through a validated form.

### Read

All existing applicants are displayed in the application interface.

### Update

Applicant information and recruitment status can be updated.

### Delete

Applicants can be removed from the tracker when they are no longer required.

## Search and Filtering

The application provides search and filtering functionality to make larger applicant lists easier to manage.

Users can:

* search candidates by relevant information
* filter candidates based on their recruitment status
* combine filtering with the current applicant list

This functionality is performed on the client side without requiring additional API requests.

## Form Validation

Applicant data is validated using **Zod** before it is added to the application state.

Validation helps ensure that required fields contain valid values before an applicant is created or updated.

This keeps invalid data from entering the application.

## Data Persistence

Applicant data is stored using the browser's **LocalStorage API**.

When the application state changes, the updated candidate list is persisted locally.

This means applicant information remains available after refreshing or reopening the application in the same browser.

## State Management

The application uses React state and hooks to manage:

* applicant data
* form state
* editing state
* search queries
* status filters

State updates are performed without directly mutating existing state.

## Component Architecture

The interface is divided into reusable React components responsible for specific parts of the application.

A simplified structure may look like:

```text
src/
├── components/
│   ├── ApplicantForm/
│   ├── ApplicantList/
│   ├── ApplicantCard/
│   └── ApplicantFilter/
├── types/
├── validation/
└── App.tsx
```

This structure keeps form handling, applicant rendering, filtering, and validation logic separated.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd applicant-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The development server will start and Vite will provide the local application URL.

## What I Practiced

While building this project, I worked with:

* React component architecture
* TypeScript types and interfaces
* CRUD operations
* state management with React hooks
* controlled forms
* form validation with Zod
* search and filtering logic
* browser storage
* immutable state updates
* reusable UI components
* separation of application responsibilities

## Possible Future Improvements

The project could be extended with:

* backend API integration
* database persistence
* authentication
* multiple user accounts
* pagination
* sorting
* candidate notes
* interview scheduling
* drag-and-drop status management
* automated tests

## Author

Developed as an internship project to practice building a practical React and TypeScript application with CRUD operations, validation, filtering, and persistent client-side data.

