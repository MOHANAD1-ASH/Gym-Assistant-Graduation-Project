import { useEffect, useRef, useState } from 'react';

export function usePoseSession() {
  const workerRef = useRef<Worker | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    workerRef.current = new Worker(
      new URL('../../../workers/poseTracker.worker.ts', import.meta.url),
      { type: 'module' },
    );

    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  return { isActive, setIsActive, workerRef };
}
