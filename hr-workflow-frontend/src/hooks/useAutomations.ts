import { useState, useEffect } from 'react';
import type { AutomationAction } from '../types';
import { fetchAutomations } from '../api/workflowApi';

export function useAutomations() {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAutomations()
      .then((data) => {
        if (!cancelled) {
          setAutomations(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch automations');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { automations, loading, error };
}
