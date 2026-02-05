import { NativeModule, requireNativeModule } from 'expo';

declare class ExpoNetworkTrafficModule extends NativeModule {
  getTotalRxBytes(): number;
  getTotalTxBytes(): number;
}

export default requireNativeModule<ExpoNetworkTrafficModule>('ExpoNetworkTraffic');