# HR Workflow Designer

This project is a full-stack application designed to help HR administrators create and test workflows such as employee onboarding and leave approvals. It features a drag-and-drop interface that enables users to visually design and validate reliable business processes.

---

## How to Run the Project

### 1. Prerequisites

This project requires **Node.js** and **Python** to be installed.

### 2. Backend

Navigate to the backend directory, install dependencies, and start the server:

```bash
cd hr-workflow-backend
pip install -r requirements.txt
python main.py
```

The backend runs on **port 8000**.

### 3. Frontend

Navigate to the frontend directory, install dependencies, and start the development server:

```bash
cd hr-workflow-frontend
npm install
npm run dev
```

The frontend runs on **port 5173**.

---

## Technical Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React 19, [React Flow](https://reactflow.dev/), Zustand, Tailwind CSS v4, Lucide React |
| **Backend** | [FastAPI](https://fastapi.tiangolo.com/), Python 3.12, Uvicorn, Pydantic |
| **State Management** | Zustand (with integrated History Stack for Undo/Redo) |
| **Styling & UI** | Tailwind v4 |
| **Build Tools** | Vite, TypeScript, NPM, Pip |

---

## Architecture Overview

The system follows a modular architecture that separates business logic from the presentation layer.

### Frontend

* Built using **React 19** and **React Flow** for the workflow canvas
* Uses **Zustand** for state management to keep the UI synchronized with workflow data
* Includes a shared layout component to ensure consistency across all node types

### Backend

* Built with **FastAPI** for the API layer
* Uses **Kahn’s Algorithm** to validate workflows by detecting cycles and unreachable nodes
* Ensures workflows conform to **Directed Acyclic Graph (DAG)** constraints before execution

---

## Key Design Decisions

* **Node Layout Pattern**
  A reusable node wrapper standardizes structure, making it easier to introduce new node types.

* **Tailwind CSS v4**
  Chosen to leverage its improved engine and modern CSS variable support.

* **Zustand over Redux**
  Selected for its simplicity and lightweight nature, which suits graph-based state management.

* **Separation of Logic and UI**
  The backend handles all critical workflow validation and simulation, while the frontend focuses on visual design. This separation keeps the application organized and simplifies future enhancements.

---

## Assumptions

* A single **Start node** is sufficient to initiate a workflow
* Automated actions rely on **mock services**, as this is a prototype
* Workflow data is stored in **local storage** instead of a database

---

## Completed Features

* Fully functional drag-and-drop workflow builder
* Undo and redo system with keyboard shortcuts
* Five unique node types with custom configuration forms
* Real-time graph validation for cycles and disconnected paths
* Interactive sandbox for workflow simulation
* JSON import and export functionality

---

## Future Improvements

* **Auto-Layout**
  Integrate a layout engine such as Dagre to automatically arrange nodes for better readability.

* **Database Persistence and User Authentication**
  Add a database (e.g., PostgreSQL or MongoDB) and user authentication to manage private and shared workflows.

* **Node Templates**
  Provide reusable node templates to help users quickly build common workflow patterns.

* **Enhanced Validation Feedback**
  Display workflow validation errors directly on nodes for clearer debugging and faster corrections.

* **Node Version History**
  Track changes to individual nodes, allowing users to review and revert configurations when needed.

---

## Submission Details

1. **GitHub Link:**
   [GitHub](https://github.com/SakshhamTheCoder/tredence-case-study)

2. **Any other apps or repos you’ve built:**

   * [TIET PhD Progress Monitoring - A web application for monitoring PhD progress of students in Thapar Institute of Engineering and Technology (60+ active users including faculty and students)](https://phdportal.thapar.edu)
   * [CCS Merch Store - Merch store for college society, integrated with PhonePe Payment Gateway (Rs. 70,000/- worth of sales handled)](https://github.com/Sakshhamthecoder/CCS-Merch-Store)

3. **A tricky frontend bug you solved:**
   Fixed a bug in the workflow designer where deleting a node would leave disconnected ghost edges on the canvas. This caused the workflow validation to fail unexpectedly. Resolved this by implementing a cleanup effect in the state manager that automatically identifies and removes all connected edges whenever a node is deleted, ensuring the graph data remains consistent.

4. **Resume and Links:**
   [Resume](https://drive.google.com/file/d/1Bu2OqOItP6q6nOHvp7PjljgkjepXYfTu/view?usp=sharing)
   [LinkedIn](https://linkedin.com/in/sakshhamthecoder)
   [GitHub](https://github.com/SakshhamTheCoder)
   [Portfolio Website](https://sakshhamthecoder.vercel.app)