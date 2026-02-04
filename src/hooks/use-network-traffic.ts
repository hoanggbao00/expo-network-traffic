import { useEffect, useState, useRef } from 'react';
import type { NetworkTrafficOptions, NetworkTrafficResult } from '../ExpoNetworkTraffic.types';
import { calculateSpeed, formatBytes } from '../utils/calculations';
import { getSafeTrafficData } from '../utils/native-wrapper';

const DEFAULT_OPTIONS: NetworkTrafficOptions = {
  interval: 3000,
  enabled: true,
  decimals: 2,
};

/**
 * A hook to get the network traffic result.
 * @param options - The options for the network traffic hook.
 * @returns The network traffic result.
 */
export function useNetworkTraffic(options: NetworkTrafficOptions = DEFAULT_OPTIONS): NetworkTrafficResult {
  const { interval, enabled, decimals } = { ...DEFAULT_OPTIONS, ...options };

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

  useEffect(() => {
    if (!enabled) return;

    const initData = getSafeTrafficData();
    lastDown.current = initData.down;
    lastUp.current = initData.up;

    const tick = () => {
      const current = getSafeTrafficData();

      const downSpeed = calculateSpeed(current.down, lastDown.current, interval!);
      const upSpeed = calculateSpeed(current.up, lastUp.current, interval!);

      lastDown.current = current.down;
      lastUp.current = current.up;

      setTraffic({
        downSpeed: downSpeed,
        upSpeed: upSpeed,
        totalDown: current.down,
        totalUp: current.up,
        downStr: formatBytes(downSpeed, decimals),
        upStr: formatBytes(upSpeed, decimals),
      });
    };

    const timer = setInterval(tick, interval);

    return () => clearInterval(timer);
  }, [interval, enabled, decimals]);

  return traffic;
}