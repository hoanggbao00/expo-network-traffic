
export const calculateSpeed = (
  currentBytes: number,
  lastBytes: number,
  intervalMs: number
): number => {
  const diff = currentBytes - lastBytes;
  if (diff <= 0) return 0;
  
  return diff / (intervalMs / 1000);
};

export const formatBytes = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return '0 B/s';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B/s', 'KB/s', 'MB/s', 'GB/s', 'TB/s'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / k ** i;
  return `${Number.parseFloat(value.toFixed(dm))} ${sizes[i]}`;
};