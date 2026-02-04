import ExpoNetworkTrafficModule from '../ExpoNetworkTrafficModule';

export const getSafeTrafficData = () => {
  try {
    return {
      down: ExpoNetworkTrafficModule.getTotalRxBytes(),
      up: ExpoNetworkTrafficModule.getTotalTxBytes(),
    };
  } catch (e) {
    return { down: 0, up: 0 };
  }
};