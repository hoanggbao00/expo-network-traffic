package com.hoanggbao00.networktraffic

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import android.net.TrafficStats

class ExpoNetworkTrafficModule : Module() {
  override fun definition() = ModuleDefinition {
    // Tên này BẮT BUỘC phải khớp với chuỗi trong requireNativeModule ở file TS
    Name("ExpoNetworkTraffic")

    // Hàm 1: Lấy tổng bytes download (Rx)
    // Trả về Double để an toàn khi qua cầu nối JS (tránh tràn số Long của Java)
    Function("getTotalRxBytes") {
      return@Function TrafficStats.getTotalRxBytes().toDouble()
    }

    // Hàm 2: Lấy tổng bytes upload (Tx)
    Function("getTotalTxBytes") {
      return@Function TrafficStats.getTotalTxBytes().toDouble()
    }
  }
}