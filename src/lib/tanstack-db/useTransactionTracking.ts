import { useCallback, useState } from "react";

import type { Transaction } from "@tanstack/db";

type UseTransactionTrackingResult = {
  storeTransaction: (tx: Transaction) => void;
  isSubmitting: boolean;
  lastError: Error | null;
};

export function useTransactionTracking(): UseTransactionTrackingResult {
  const [pendingCount, setPendingCount] = useState(0);
  const [lastError, setLastError] = useState<Error | null>(null);

  const storeTransaction = useCallback((tx: Transaction): void => {
    setPendingCount((count) => count + 1);

    tx.isPersisted.promise
      .then(() => {
        setLastError(null);
      })
      .catch((error: unknown) => {
        setLastError(error instanceof Error ? error : new Error(String(error)));
      })
      .finally(() => {
        setPendingCount((count) => count - 1);
      });
  }, []);

  return {
    storeTransaction,
    isSubmitting: pendingCount > 0,
    lastError,
  };
}
