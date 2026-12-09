import AxiosBase from './axios/AxiosBase'
import type { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'

const ApiService = {
    fetchDataWithAxios<Response = unknown, Request = any>(
        param: AxiosRequestConfig<Request>,
    ) {
        return new Promise<Response>((resolve, reject) => {
            AxiosBase(param)
                .then((response: AxiosResponse<Response>) => {
                    const body = response.data as Record<string, unknown> | null
                    if (
                        body &&
                        typeof body === 'object' &&
                        !Array.isArray(body) &&
                        typeof body.success === 'boolean' &&
                        'data' in body &&
                        Object.keys(body).every((k) =>
                            ['success', 'message', 'data', 'meta'].includes(k),
                        )
                    ) {
                        resolve(body.data as Response)
                        return
                    }
                    resolve(response.data)
                })
                .catch((errors: AxiosError) => {
                    reject(errors)
                })
        })
    },
}

export default ApiService
