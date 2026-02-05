package com.hoanggbao00.networktraffic

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import android.net.TrafficStats

class ExpoNetworkTrafficModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExpoNetworkTraffic")

    Function("getTotalRxBytes") {
      return@Function TrafficStats.getTotalRxBytes().toDouble()
    }

    Function("getTotalTxBytes") {
      return@Function TrafficStats.getTotalTxBytes().toDouble()
    }
  }
}