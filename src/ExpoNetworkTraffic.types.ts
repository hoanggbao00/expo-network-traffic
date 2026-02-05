export interface NetworkTrafficOptions {
  /**
   * The interval in milliseconds to get the network traffic result.
   * @default 3000
   */
  interval?: number;
  /**
   * Whether the network traffic hook is enabled.
   * @default true
   */
  enabled?: boolean;
  /**
   * The number of decimals to display in the network traffic result.
   * @default 2
   */
  decimals?: number;
  /**
   * Whether to automatically clear the total downloaded and uploaded bytes.
   * @default true
   */
  autoClearTotal?: boolean;
}

export interface NetworkTrafficResult {
  /**
   * The current downloaded speed in bytes per second.
   * @example 1000
   */
  downSpeed: number; 
  /**
   * The current uploaded speed in bytes per second.
   * @example 1000
   */
  upSpeed: number;
  /**
   * The total downloaded bytes.
   * @example 1000
   */
  totalDown: number;       
  /**
   * The total uploaded bytes.
   * @example 1000
   */
  totalUp: number;       
  /**
   * The current downloaded speed in bytes per second formatted as a string.
   * @example "1000 B/s"
   */
  downStr: string;
  /**
   * The current uploaded speed in bytes per second formatted as a string.
   * @example "1000 B/s"
   */
  upStr: string;
}