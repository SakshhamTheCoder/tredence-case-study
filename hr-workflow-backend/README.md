# HR Workflow Designer – Backend

This backend is built using FastAPI to provide a robust validation and simulation engine for HR workflows. The architecture is designed to be modular, treating workflows as pure graph data structures.

## Architecture

The system is structured with a clear separation of concerns:

* **Logic Layer (`app/services.py`)**: Implements **Kahn's Algorithm** to perform topological sorting and cycle detection, ensuring that every workflow forms a valid Directed Acyclic Graph (DAG).
* **Simulation Engine**: Generates a realistic, chronological timeline of workflow execution, incorporating randomized outcomes for approval thresholds.
* **Model Layer (`app/models.py`)**: Uses Pydantic models to strictly enforce data schemas between the frontend and backend.
* **Data Layer (`app/data.py`)**: Centralizes mock automation templates and parameters, keeping business logic clean and maintainable.

## Key Features

* **Workflow Validation**: Includes comprehensive checks for unreachable nodes, multiple start nodes, and logical cycles.
* **Asynchronous Simulation**: Produces timestamped results with status-specific messaging (Success, Warning, Error).
* **Extensible Action System**: Allows new automated actions to be added easily by updating the shared data module.

## Technical Decisions

FastAPI was chosen for its performance and native support for asynchronous operations. The validation layer is designed to be stateless, enabling easy scalability for future integration with persistent databases or multi-user environments.
