import { useCallback, useRef } from 'react';
import type { WorkflowNodeType } from '../types';
import { useWorkflowStore } from '../store/workflowStore';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RFInstance = { screenToFlowPosition: (pos: { x: number; y: number }) => { x: number; y: number } } & Record<string, any>;

export function useDragAndDrop() {
  const reactFlowInstance = useRef<RFInstance | null>(null);
  const addNode = useWorkflowStore((s) => s.addNode);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const setReactFlowInstance = useCallback((instance: any) => {
    reactFlowInstance.current = instance as RFInstance;
  }, []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow') as WorkflowNodeType;
      if (!type || !reactFlowInstance.current) return;

      const position = reactFlowInstance.current.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(type, position);
    },
    [addNode],
  );

  return { setReactFlowInstance, onDragOver, onDrop };
}
