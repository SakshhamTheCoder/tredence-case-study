# HR Workflow Designer – Frontend

This frontend is built as a high-performance visual workspace using React and React Flow. The design emphasizes a minimalist yet highly functional interface tailored for HR administrators.

## Architecture

The application follows a modular approach to manage the complex state requirements of a graph-based editor:

* **React Flow Canvas**: Utilizes the `@xyflow/react` library to handle the infinite canvas, node rendering, and edge connections.
* **Zustand State Management**: Employs a centralized store to manage graph updates, selection states, and simulation results. Zustand is chosen for its performance advantages over Redux in high-frequency update scenarios such as node dragging.
* **NodeLayout Pattern**: Defines a unified structural wrapper for custom nodes, ensuring consistent UI elements such as handles, headers, and selection states across all node types.

## Key Features

* **Undo/Redo System**: Supports a 50-step history stack with keyboard shortcuts, enabling a smooth “time travel” editing experience.
* **Dynamic Simulation Sandbox**: Provides an execution panel that visualizes backend simulation results in a chronological timeline.
* **Context-Aware Forms**: Delivers dynamic property panels for each node type, with real-time synchronization to the application state.
* **Tailwind CSS Integration**: Leverages a modern, CSS-variable-driven design system for clean and scalable styling.

## Performance Decisions

Rendering performance is optimized through selective store subscriptions. This ensures that interactions such as dragging a single node do not trigger unnecessary re-renders in unrelated components like sidebars or configuration panels, maintaining responsiveness even as workflows scale.
