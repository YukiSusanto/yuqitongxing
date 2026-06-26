import request from '@/utils/axios'

export interface AgentItem {
  id: number
  name: string
  category: string
  description: string
  iconName: string
  colorScheme: string
  avatarUrl: string | null
  channel: string
  appId: string | null
  cozeBotId: string | null
  payPerUseLabel: string
  subscriptionLabel: string
  usageText: string
  accuracy: string
  hot: boolean
}

export interface AgentListParams {
  category?: string
  keyword?: string
}

export function listAgents(params?: AgentListParams) {
  return request.get<{ success: boolean; data: AgentItem[] }>('/agents/list', { params })
}

export function getAgentDetail(id: number) {
  return request.get<{ success: boolean; data: AgentItem }>(`/agents/detail/${id}`)
}
