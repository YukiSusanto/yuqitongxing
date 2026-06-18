/**
 * 全局颜色/渐变映射工具
 */

export type AgentColor = 'blue' | 'green' | 'orange' | 'purple'

// blue → amber/gold tone
export const colorGradients: Record<AgentColor, string> = {
  blue: 'linear-gradient(135deg, #FFF9E6, #FFE599)',
  green: 'linear-gradient(135deg, #E8FAF2, #C7F3DE)',
  orange: 'linear-gradient(135deg, #FFF4EC, #FFE0CC)',
  purple: 'linear-gradient(135deg, #F3E8FF, #E9D5FF)',
}

export const colorTextMap: Record<AgentColor, string> = {
  blue: 'text-brand-600',
  green: 'text-success-600',
  orange: 'text-orange-600',
  purple: 'text-purple-600',
}

export const colorBgMap: Record<AgentColor, string> = {
  blue: 'bg-brand-50',
  green: 'bg-success-50',
  orange: 'bg-orange-50',
  purple: 'bg-purple-50',
}

export const colorBorderMap: Record<AgentColor, string> = {
  blue: 'border-brand-200',
  green: 'border-success-200',
  orange: 'border-orange-200',
  purple: 'border-purple-200',
}

export function gradientStyle(color: AgentColor): Record<string, string> {
  return { background: colorGradients[color] }
}

export function textColor(color: AgentColor): string {
  return colorTextMap[color]
}

export function bgColor(color: AgentColor): string {
  return colorBgMap[color]
}

export function agentBadgeClass(color: AgentColor): string {
  return `${bgColor(color)} ${textColor(color)}`
}

const palette: AgentColor[] = ['blue', 'green', 'orange', 'purple']
export function colorByIndex(index: number): AgentColor {
  return palette[index % palette.length]
}
