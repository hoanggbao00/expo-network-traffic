import ExpoModulesCore

public class ExpoNetworkTrafficModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ExpoNetworkTraffic")

    Function("getTotalRxBytes") {
      return 0.0
    }

    Function("getTotalTxBytes") {
      return 0.0
    }
  }
}