import request from '@/utils/axios'

export interface ContactSubmitRequest {
  name: string
  company: string
  phone: string
  email?: string
  scale?: string
  message?: string
}

export function submitContact(data: ContactSubmitRequest) {
  return request.post('/contact/submit', data)
}
