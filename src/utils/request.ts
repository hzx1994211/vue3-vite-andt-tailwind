import type { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import axios from 'axios'

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API,
  timeout: 10 * 1000, // 请求超时时间
  headers: { 'Content-Type': 'application/json;charset=UTF-8' },
})

//  请求拦截
service.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  // 这里可以设置token: config!.headers!.Authorization = token
  return config
})

//  响应拦截
service.interceptors.response.use(
  (response: AxiosResponse) => {
    const data = response.data
    if (data.code === 200) {
      return data
    } else {
      return Promise.reject(data)
    }
  },
  (err) => {
    return Promise.reject(err.response)
  },
)

const request = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  get<T = unknown>(url: string, data?: any): Promise<T> {
    return request.request('GET', url, { params: data })
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  post<T = unknown>(url: string, data?: any): Promise<T> {
    return request.request('POST', url, { data })
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  request<T = unknown>(method = 'POST', url: string, data?: any): Promise<T> {
    return new Promise((resolve, reject) => {
      service({ method, url, ...data })
        .then((res) => {
          resolve(res as unknown as Promise<T>)
        })
        .catch((e: Error | AxiosError) => {
          reject(e)
        })
    })
  },
}

export default request
