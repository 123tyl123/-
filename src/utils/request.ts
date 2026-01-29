import router from '@/router'
import { useUserStore } from '@/stores'
import axios, { AxiosError, type Method } from 'axios'
import { showToast } from 'vant'
import type { User } from '@/types/user'
const instance = axios.create({
  // 基础路径
  baseURL: 'https://consult-api.itheima.net/',
  timeout: 10000,
})
instance.interceptors.request.use((config) => {
  const store = useUserStore()
  // console.log('当前 Store 中的 Token:', store.user?.token) // 👈 打印看看有没有值

  if (store.user?.token) {
    config.headers.Authorization = `Bearer ${store.user.token}`
    // console.log('拦截器已注入 Header:', config.headers.Authorization)
  } else {
    // console.warn('拦截器未发现 Token，跳过注入')
  }
  return config
})
instance.interceptors.response.use(
  (res) => {
    if (res.data.code !== 10000) {
      showToast(res.data.msg || '业务失败')
      return Promise.reject(res.data)
    }
    return res.data
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      const store = useUserStore()
      store.delUser()
      router.push({
        path: '/login',
        query: {
          returnUrl: router.currentRoute.value.path,
        },
      })
    }
    return Promise.reject(error)
  },
)
export default instance
type Data<T> = {
  code: number
  msg: string
  data: T
}
export const request=<T>(url: string, method: Method = 'GET', submitData?: object): Promise<Data<T>> => {
  return instance.request<any,Data<T>>({
    url,
    method,
    [method.toLowerCase() === 'get' ? 'params' : 'data']: submitData,
  })
}
