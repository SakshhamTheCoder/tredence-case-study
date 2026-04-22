import { ReactFlowProvider } from '@xyflow/react';
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import WorkflowCanvas from './components/WorkflowCanvas';
import ConfigPanel from './components/ConfigPanel';
import SandboxPanel from './components/SandboxPanel';
import { useWorkflowStore } from './store/workflowStore';

export default function App() {
  const isSandboxOpen = useWorkflowStore((s) => s.isSandboxOpen);

  return (
    <ReactFlowProvider>
      <div className="flex h-screen flex-col bg-surface-alt text-primary font-sans">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <PanelGroup direction="horizontal">
            <Panel defaultSize={15} minSize={10} className="flex">
              <Sidebar />
            </Panel>

            <PanelResizeHandle className="w-px bg-border hover:bg-accent transition-colors" />

            <Panel defaultSize={65} minSize={30}>
              <PanelGroup direction="vertical">
                <Panel defaultSize={70} minSize={20} className="flex flex-col">
                  <div className="flex flex-1 overflow-hidden">
                    <WorkflowCanvas />
                  </div>
                </Panel>
                
                {isSandboxOpen && (
                  <>
                    <PanelResizeHandle className="h-px bg-border hover:bg-accent transition-colors" />
                    <Panel defaultSize={30} minSize={10} className="bg-surface">
                      <SandboxPanel />
                    </Panel>
                  </>
                )}
              </PanelGroup>
            </Panel>

            <PanelResizeHandle className="w-px bg-border hover:bg-accent transition-colors" />

            <Panel defaultSize={20} minSize={15} className="flex">
              <ConfigPanel />
            </Panel>
          </PanelGroup>
        </div>
      </div>
    </ReactFlowProvider>
  );
}
