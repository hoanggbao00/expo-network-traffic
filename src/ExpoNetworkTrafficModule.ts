import { NativeModule, requireNativeModule } from 'expo';

declare class ExpoNetworkTrafficModule extends NativeModule {
  getTotalRxBytes(): number;
  getTotalTxBytes(): number;
}

// Load module từ Native
export default requireNativeModule<ExpoNetworkTrafficModule>('ExpoNetworkTraffic');