import { useCallback, useEffect, useRef, useState } from 'react';
import type { NetworkTrafficOptions, NetworkTrafficResult } from '../ExpoNetworkTraffic.types';
import { calculateSpeed, formatBytes } from '../utils/calculations';
import { getSafeTrafficData } from '../utils/native-wrapper';
 
const DEFAULT_OPTIONS: NetworkTrafficOptions = {
  interval: 3000,
  enabled: true,
  decimals: 2,
  autoClearTotal: true,
};

/**
 * A hook to get the network traffic result.
 * @param options - The options for the network traffic hook.
 * @returns The network traffic result.
 */
export function useNetworkTraffic(options: NetworkTrafficOptions = DEFAULT_OPTIONS): NetworkTrafficResult & { clearTotal: () => void } {
  const { interval, enabled, decimals, autoClearTotal } = { ...DEFAULT_OPTIONS, ...options };
  const intervalMs = interval ?? DEFAULT_OPTIONS.interval;

  const [traffic, setTraffic] = useState<NetworkTrafficResult>({
    downSpeed: 0,
    upSpeed: 0,
    totalDown: 0,
    totalUp: 0,
    downStr: '0 B/s',
    upStr: '0 B/s',
  });

  const lastDown = useRef<number>(0);
  const lastUp = useRef<number>(0);
  const baselineDown = useRef<number>(0);
  const baselineUp = useRef<number>(0);

  const prevEnabled = useRef<boolean>(enabled);

  const clearTotal = useCallback(() => {
    // Set baseline to current native totals so session totals reset to 0
    const current = getSafeTrafficData();
    const currentDown: number = current.down ?? lastDown.current;
    const currentUp: number = current.up ?? lastUp.current;

    baselineDown.current = currentDown;
    baselineUp.current = currentUp;

    setTraffic((prev) => ({
      ...prev,
      totalDown: 0,
      totalUp: 0,
    }));
  }, []);

  useEffect(() => {
    // When enabled transitions false -> true, reset totals immediately.
    if (enabled && !prevEnabled.current && autoClearTotal) {
      clearTotal();
    }

    prevEnabled.current = enabled;
  }, [autoClearTotal, clearTotal, enabled]);

  useEffect(() => {
    if (!enabled) return;

    const initData = getSafeTrafficData();
    const initDown: number = initData.down ?? 0;
    const initUp: number = initData.up ?? 0;

    lastDown.current = initDown;
    lastUp.current = initUp;

    // Set initial baseline so totals start at 0
    baselineDown.current = initDown;
    baselineUp.current = initUp;

    const tick = () => {
      const current = getSafeTrafficData();
      const currentDown: number = current.down ?? lastDown.current;
      const currentUp: number = current.up ?? lastUp.current;

      const downSpeed = calculateSpeed(currentDown, lastDown.current, intervalMs ?? 0);
      const upSpeed = calculateSpeed(currentUp, lastUp.current, intervalMs ?? 0);

      lastDown.current = currentDown;
      lastUp.current = currentUp;

      // Calculate session totals by subtracting baseline, clamped to >= 0
      const sessionTotalDown = Math.max(0, currentDown - baselineDown.current);
      const sessionTotalUp = Math.max(0, currentUp - baselineUp.current);

      setTraffic({
        downSpeed: downSpeed,
        upSpeed: upSpeed,
        totalDown: sessionTotalDown,
        totalUp: sessionTotalUp,
        downStr: formatBytes(downSpeed, decimals),
        upStr: formatBytes(upSpeed, decimals),
      });
    };

    const timer = setInterval(tick, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs, enabled, decimals]);

  return {
    ...traffic,
    clearTotal,
  };
}