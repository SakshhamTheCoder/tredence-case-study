import type {
  AutomationAction,
  SimulationResult,
  ValidationResult,
  WorkflowJSON,
} from '../types';

const API_BASE = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export function fetchAutomations(): Promise<AutomationAction[]> {
  return request<AutomationAction[]>('/automations');
}

export function validateWorkflow(
  workflow: WorkflowJSON,
): Promise<ValidationResult> {
  return request<ValidationResult>('/validate', {
    method: 'POST',
    body: JSON.stringify(workflow),
  });
}

export function simulateWorkflow(
  workflow: WorkflowJSON,
): Promise<SimulationResult> {
  return request<SimulationResult>('/simulate', {
    method: 'POST',
    body: JSON.stringify(workflow),
  });
}
