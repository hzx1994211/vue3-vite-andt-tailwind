import * as echarts from 'echarts/core'

// 只加载你需要的组件
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
} from 'echarts/components'

import { LineChart, BarChart, PieChart } from 'echarts/charts'

import { CanvasRenderer } from 'echarts/renderers'

// 注册组件
echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  LineChart,
  BarChart,
  PieChart,
  CanvasRenderer,
])

// 导出类型和创建实例方法
export type { EChartsOption, ECharts } from 'echarts'
export type EChartsInstance = echarts.ECharts

export { echarts }

export function useEcharts(dom: HTMLDivElement): EChartsInstance {
  return echarts.init(dom)
}
