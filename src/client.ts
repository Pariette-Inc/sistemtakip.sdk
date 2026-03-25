import axios, { AxiosInstance } from 'axios'
import { SistemTakipConfig, API_URLS, TriggerResponse, SistemTakipError } from './types'

export class SistemTakipClient {
  private http: AxiosInstance
  readonly apiKey: string

  constructor(config: SistemTakipConfig) {
    this.apiKey = config.apiKey
    const baseURL = API_URLS[config.mode ?? 'production']

    this.http = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      timeout: config.timeout ?? 10000,
    })

    this.http.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          const data = error.response.data
          throw new SistemTakipError(
            data?.message || error.message,
            error.response.status,
            data
          )
        }
        throw new SistemTakipError(error.message, 0)
      }
    )
  }

  async trigger(title: string, message: string, level: string): Promise<TriggerResponse> {
    const response = await this.http.post<TriggerResponse>(
      `/sdk/log/${this.apiKey}`,
      { title, message, level }
    )
    return response.data
  }
}
