import {
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from '@xyflow/react';
import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import {
  type WorkflowNodeType,
  type WorkflowNodeData,
  type WorkflowJSON,
  type SimulationResult,
  type ValidationResult,
  getDefaultNodeData,
} from '../types';

export interface WorkflowState {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;
  simulationResult: SimulationResult | null;
  validationResult: ValidationResult | null;
  isSandboxOpen: boolean;
  past: { nodes: Node<WorkflowNodeData>[]; edges: Edge[] }[];
  future: { nodes: Node<WorkflowNodeData>[]; edges: Edge[] }[];
  canUndo: boolean;
  canRedo: boolean;

  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;

  addNode: (type: WorkflowNodeType, position: { x: number; y: number }) => void;
  updateNodeData: (id: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (id: string) => void;
  setSelectedNode: (id: string | null) => void;
  setSimulationResult: (result: SimulationResult | null) => void;
  setValidationResult: (result: ValidationResult | null) => void;
  setSandboxOpen: (open: boolean) => void;
  getWorkflowJSON: () => WorkflowJSON;
  importWorkflow: (json: WorkflowJSON) => void;
  clearWorkflow: () => void;
  undo: () => void;
  redo: () => void;
  takeSnapshot: () => void;
}

const MAX_HISTORY = 50;

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  simulationResult: null,
  validationResult: null,
  isSandboxOpen: false,
  past: [],
  future: [],
  canUndo: false,
  canRedo: false,

  takeSnapshot: () => {
    const { nodes, edges, past } = get();
    // Record current state before a change is applied
    const newPast = [...past, { nodes: [...nodes], edges: [...edges] }].slice(-MAX_HISTORY);
    set({
      past: newPast,
      future: [],
      canUndo: true,
      canRedo: false,
    });
  },

  undo: () => {
    const { nodes, edges, past, future } = get();
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    const newFuture = [{ nodes: [...nodes], edges: [...edges] }, ...future].slice(0, MAX_HISTORY);

    set({
      nodes: previous.nodes,
      edges: previous.edges,
      past: newPast,
      future: newFuture,
      canUndo: newPast.length > 0,
      canRedo: true,
      selectedNodeId: null,
    });
  },

  redo: () => {
    const { nodes, edges, past, future } = get();
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);
    const newPast = [...past, { nodes: [...nodes], edges: [...edges] }].slice(-MAX_HISTORY);

    set({
      nodes: next.nodes,
      edges: next.edges,
      past: newPast,
      future: newFuture,
      canUndo: true,
      canRedo: newFuture.length > 0,
      selectedNodeId: null,
    });
  },

  onNodesChange: (changes) => {
    // Capture snapshots for removals or dimensionality changes (internal React Flow logic)
    const removedNodeIds = changes
      .filter((c) => c.type === 'remove')
      .map((c) => (c as { id: string }).id);

    if (removedNodeIds.length > 0) {
      get().takeSnapshot();
      // Clean up edges connected to removed nodes to prevent "ghost edges"
      set({
        edges: get().edges.filter(
          (e) => !removedNodeIds.includes(e.source) && !removedNodeIds.includes(e.target)
        ),
      });
    } else if (changes.some((c) => c.type === 'replace')) {
      get().takeSnapshot();
    }

    set({ nodes: applyNodeChanges(changes, get().nodes) as Node<WorkflowNodeData>[] });
  },

  onEdgesChange: (changes) => {
    const shouldSnapshot = changes.some(c => c.type === 'remove');
    if (shouldSnapshot) get().takeSnapshot();
    
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    get().takeSnapshot();
    set({
      edges: addEdge(
        {
          ...connection,
          id: uuidv4(),
          animated: true,
          style: { stroke: 'var(--color-accent)', strokeWidth: 2 },
        },
        get().edges,
      ),
    });
  },

  addNode: (type, position) => {
    get().takeSnapshot();
    const id = uuidv4();
    const newNode: Node<WorkflowNodeData> = {
      id,
      type,
      position,
      data: getDefaultNodeData(type),
    };
    set({ nodes: [...get().nodes, newNode] });
  },

  updateNodeData: (id, data) => {
    get().takeSnapshot();
    set({
      nodes: get().nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n,
      ),
    });
  },

  deleteNode: (id) => {
    get().takeSnapshot();
    set({
      nodes: get().nodes.filter((n) => n.id !== id),
      edges: get().edges.filter((e) => e.source !== id && e.target !== id),
      selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId,
    });
  },

  setSelectedNode: (id) => set({ selectedNodeId: id }),

  setSimulationResult: (result) => set({ simulationResult: result }),

  setValidationResult: (result) => set({ validationResult: result }),

  setSandboxOpen: (open) => set({ isSandboxOpen: open }),

  getWorkflowJSON: (): WorkflowJSON => {
    const { nodes, edges } = get();
    return {
      nodes: nodes.map((n) => ({
        id: n.id,
        type: n.type!,
        data: n.data as unknown as Record<string, unknown>,
        position: n.position,
      })),
      edges: edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        sourceHandle: e.sourceHandle,
        targetHandle: e.targetHandle,
      })),
    };
  },

  importWorkflow: (json) => {
    get().takeSnapshot();
    set({
      nodes: json.nodes.map((n) => ({
        id: n.id,
        type: n.type as WorkflowNodeType,
        position: n.position,
        data: n.data as unknown as WorkflowNodeData,
      })),
      edges: json.edges.map((e) => ({
        ...e,
        animated: true,
        style: { stroke: 'var(--color-accent)', strokeWidth: 2 },
      })),
      selectedNodeId: null,
      simulationResult: null,
      validationResult: null,
    });
  },

  clearWorkflow: () => {
    get().takeSnapshot();
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      simulationResult: null,
      validationResult: null,
    });
  },
}));
