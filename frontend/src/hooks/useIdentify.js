import { useState, useCallback } from 'react';
import { identifySpecies } from '../utils/api';

export function useIdentify() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const identify = useCallback(async (base64, mimeType) => {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await identifySpecies(base64, mimeType);

      if (response.success) {
        setResult(response.result);
      } else {
        setError(response.error || 'Identification failed. Please try again.');
      }
    } catch {
      setError('Failed to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setLoading(false);
  }, []);

  return { loading, result, error, identify, reset };
}
