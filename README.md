# Ticket Tracker – MERN Stack Application

A full-stack bug and support ticket management application built using the MERN stack (MongoDB, Express.js, React.js and Node.js). The application allows users to create, view, update, delete and manage support tickets through a simple and user-friendly interface.

## 1. Problem Statement

Managing bugs and support requests without a centralized system can make it difficult to track issues, monitor their progress and prioritize tasks.

Ticket Tracker solves this problem by providing a centralized application where users can manage support tickets, assign priorities, update ticket statuses and quickly find specific tickets.

## 2. Features and Functionality

- **Create Tickets:** Add new tickets with a title, description, priority and status.
- **View Tickets:** Display all available tickets in an organized interface.
- **Edit Tickets:** Update existing ticket information.
- **Delete Tickets:** Remove tickets that are no longer required.
- **Priority Management:** Set ticket priority to Low, Medium or High.
- **Status Management:** Track tickets using Open, In Progress and Resolved statuses.
- **Filter Tickets:** Filter tickets based on their current status.
- **Search Tickets:** Search for tickets using their titles.
- **Input Validation:** Validate user input and return clear error messages.
- **Error Handling:** Handle invalid requests, missing tickets and malformed data.
- **UI States:** Display appropriate loading, empty and error states.

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| HTTP Client | Axios |
| Backend | Node.js |
| API Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Testing | Jest and Supertest |
| Code Quality | ESLint |
| AI Development Tools | Code0, Claude and Codex |

## 4. Application Architecture

The application follows a client-server architecture.

```text
React Frontend (Port 5173)
        |
        | Axios API Requests
        | /api
        v
Vite Development Proxy
        |
        v
Express Backend (Port 5001)
        |
        |-- Routes
        |-- Controllers
        |-- Models
        |-- Middleware
        |
        v
MongoDB Atlas
```

### Backend Structure

```text
server/
├── config/
│   └── Database connection
├── models/
│   └── Ticket schema
├── controllers/
│   └── Ticket request logic
├── routes/
│   └── API route definitions
├── middleware/
│   └── Error handling and 404 handler
├── tests/
│   └── API tests
├── app.js
├── server.js
└── .env.example
```

The backend follows a structured approach:

- **Routes:** Define API endpoints and connect them to controllers.
- **Controllers:** Handle business logic and HTTP requests.
- **Models:** Define the ticket schema using Mongoose.
- **Middleware:** Handle application errors and unknown routes.
- **Configuration:** Manage the MongoDB database connection.

The frontend communicates with the backend through Axios requests. Vite proxies `/api` requests to the Express server.

## 5. Installation and Setup

### Requirements

- Node.js (LTS version)
- npm
- Git
- MongoDB Atlas account and cluster

### Clone the Repository

```bash
git clone https://github.com/adilk602/ticket-tracker.git
cd ticket-tracker
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5001
MONGO_URI=your-mongodb-connection-string
```

Use `.env.example` as a reference. Do not commit your actual `.env` file or database credentials to GitHub.

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

## 6. Running the Application

### Start the Backend

From the server directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5001
```

### Start the Frontend

From the client directory:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

The frontend communicates with the Express backend through the configured Vite proxy.

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server health |
| POST | `/api/tickets` | Create a new ticket |
| GET | `/api/tickets` | Retrieve tickets with optional filters |
| GET | `/api/tickets/:id` | Retrieve a specific ticket |
| PUT | `/api/tickets/:id` | Update an existing ticket |
| DELETE | `/api/tickets/:id` | Delete a ticket |

### Filtering and Searching

The ticket listing endpoint supports optional query parameters:

```text
GET /api/tickets?status=Open
GET /api/tickets?search=login
GET /api/tickets?status=In%20Progress&search=bug
```

## 8. Testing and Debugging

The application uses Jest and Supertest to test backend API functionality.

Run the tests from the `server` directory:

```bash
npm test
```

**12 automated API tests** cover the following scenarios:

- Creating tickets with valid data (201).
- Rejecting invalid ticket data (400).
- Handling requests with no body.
- Handling null priority values using the default.
- Retrieving and filtering tickets.
- Searching tickets by title.
- Rejecting repeated search parameters.
- Rejecting invalid status filters.
- Updating existing tickets.
- Deleting tickets.
- Returning 404 for missing ticket IDs.
- Returning 400 for malformed ticket IDs.

Tests create temporary tickets using a `TEST` title prefix and delete them after execution.

### Linting

Run ESLint separately in both application folders:

```bash
# Backend
cd server
npm run lint

# Frontend
cd client
npm run lint
```
## Screenshots

### Ticket list and create form

![Ticket list and create form](docs/screenshot-list.png)

The main page shows the New ticket form, the search box and status filter, and the list of tickets with priority badges and status controls.

### Validation error

![Validation error for a short title](docs/screenshot-validation.png)

A title shorter than 3 characters shows "Title must be at least 3 characters" and is not sent to the server.

### Edit ticket

![Edit ticket form](docs/screenshot-edit.png)

Clicking Edit fills the form with the ticket's current values. Update saves the changes, and Cancel returns to the create form.


### Application Demonstration

A short screen recording can demonstrate the main application workflows, including creating, editing, filtering and deleting tickets.

**Demo Video:** [Add Loom or unlisted YouTube link here]

## 10. AI Development Experience

AI development tools were used during the development of Ticket Tracker to understand the application architecture, identify bugs, improve API validation, develop frontend components and assist with debugging.

AI-generated suggestions were reviewed and tested independently before implementation.

### 10.1 Code0 VS Code Extension

Code0 was used during development to assist with backend code review, frontend component development and API integration.

The following table documents the development activities:

| # | Development Activity | What I Asked | What It Returned | What I Checked or Changed | Result |
|---|---|---|---|---|---|
| 1 | Backend Controller Review | Review `ticketController.js` for bugs and edge cases involving validation, IDs, search and API responses. | Identified 13 points related to validation, IDs, search and response handling. | Tested the suggested issues using PowerShell requests. Confirmed issues involving null values, repeated search parameters and invalid status filters. | Fixed null-value handling, repeated search parameters and invalid status filters. Added corresponding automated tests. |
| 2 | React Frontend Component Development | Review the ticket listing and ticket form components. Suggest improvements for handling ticket creation, editing and displaying ticket information. | Provided suggestions for component structure, form handling and displaying ticket data. | Reviewed the component logic and checked the ticket creation and editing workflows in the browser. | Improved the frontend component structure and ensured the main ticket management workflows worked correctly. |
| 3 | Frontend and Backend API Integration | Review how the React frontend communicates with the Express backend using Axios and identify possible API integration issues. | Suggested improvements for API request handling, response processing and error handling. | Checked API requests against the backend endpoints and tested ticket creation, retrieval, updating and deletion through the frontend. | Improved API communication and verified the main frontend and backend workflows. |

The Code0 suggestions were used as development assistance. The implementation was reviewed and tested to ensure that the application behaved as expected.

### 10.2 Other AI Development Tools

Other AI tools, including Claude and Codex, were also used during development.

#### Claude (Anthropic)

| # | Development Activity | What I Asked | What It Returned | What I Checked or Changed | Result |
|---|---|---|---|---|---|
| 1 | Backend Error Handling | Explain the error handler and investigate why creating a ticket without a request body caused an error. | Explained the undefined `req.body` issue and suggested a safe default. | Reproduced the 500 error before the change, applied the fix and added an automated test. | The request now returns 400 instead of 500. All 12 API tests pass. |
| 2 | Malformed JSON Debugging | Investigate why malformed JSON requests were returning 500 errors. | Identified the `entity.parse.failed` error type in Express body parsing. | Reproduced the issue using curl and updated the error-handling middleware. | Malformed JSON requests now return 400 instead of 500. |

#### Codex

| # | Development Activity | What I Asked | What It Returned | What I Checked or Changed | Result |
|---|---|---|---|---|---|
| 1 | Backend Architecture and Code Inspection | Inspect the ticket controller, Mongoose model, error-handling middleware and search for related references throughout the server folder. | Provided a PowerShell command using `Get-Content` and `rg` to inspect `ticketController.js`, `Ticket.js`, `errorHandler.js` and references to routes, API endpoints and Mongoose. | Reviewed the retrieved source code and checked how the controller, model, middleware and application routes were connected. | Gained a clearer understanding of the backend structure and the relationships between API routes, controllers, database models and error handling. |

### 10.3 Independent Verification

AI tools were used as development assistants rather than replacements for understanding or testing the implementation.

The suggestions were reviewed against the existing project code. API requests were tested using PowerShell and curl, and automated tests were added to verify important fixes.

The final implementation was checked against the expected application behavior.

## 11. Known Limitations and Future Improvements

The current application has some limitations:

- No authentication or user accounts.
- No pagination; all matching tickets are returned.
- Search currently matches ticket titles only.
- Case-insensitive regular expression search may become slower with large datasets.
- The PUT endpoint currently supports partial updates. A PATCH endpoint would be more appropriate.
- Unknown fields in update requests are ignored rather than rejected.

### Possible Future Improvements

- Implement user authentication and role-based access.
- Add pagination and sorting.
- Support searching ticket descriptions.
- Add ticket creation and update timestamps.
- Introduce a PATCH endpoint.
- Add more comprehensive frontend and integration tests.

## 12. Author

**ADIL K**

B.Tech – Artificial Intelligence and Data Science

KMCT ITM, Kuttipuram

GitHub: [https://github.com/adilk602](https://github.com/adilk602)

---

**Project:** Ticket Tracker

**Technology:** MERN Stack

**Purpose:** Bug and Support Ticket Management