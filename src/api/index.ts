import request from '@/utils/request'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const login = (data?: any) => request.post('/login', data)
