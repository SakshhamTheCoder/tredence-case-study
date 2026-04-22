import { useState, useCallback } from 'react';
import type { SimulationResult, ValidationResult } from '../types';
import { simulateWorkflow, validateWorkflow } from '../api/workflowApi';
import { useWorkflowStore } from '../store/workflowStore';

export function useSimulation() {
  const [simLoading, setSimLoading] = useState(false);
  const [valLoading, setValLoading] = useState(false);
  const getWorkflowJSON = useWorkflowStore((s) => s.getWorkflowJSON);
  const setSimulationResult = useWorkflowStore((s) => s.setSimulationResult);
  const setValidationResult = useWorkflowStore((s) => s.setValidationResult);

  const runSimulation = useCallback(async (): Promise<SimulationResult | null> => {
    setSimLoading(true);
    try {
      const workflow = getWorkflowJSON();
      const result = await simulateWorkflow(workflow);
      setSimulationResult(result);
      return result;
    } catch {
      const errResult: SimulationResult = {
        success: false,
        steps: [],
        errors: ['Failed to connect to the simulation server.'],
      };
      setSimulationResult(errResult);
      return errResult;
    } finally {
      setSimLoading(false);
    }
  }, [getWorkflowJSON, setSimulationResult]);

  const runValidation = useCallback(async (): Promise<ValidationResult | null> => {
    setValLoading(true);
    try {
      const workflow = getWorkflowJSON();
      const result = await validateWorkflow(workflow);
      setValidationResult(result);
      return result;
    } catch {
      const errResult: ValidationResult = {
        valid: false,
        errors: ['Failed to connect to the validation server.'],
        warnings: [],
      };
      setValidationResult(errResult);
      return errResult;
    } finally {
      setValLoading(false);
    }
  }, [getWorkflowJSON, setValidationResult]);

  return { runSimulation, runValidation, simLoading, valLoading };
}
