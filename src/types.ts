export type LogLevel = 'info' | 'warn' | 'error' | 'critical' | 'confirm' | 'debug'

export interface SistemTakipConfig {
  /** SDK API anahtarı (st_...) — panelde SDK Keys bölümünden alınır */
  apiKey: string
  /** Ortam seçimi. Varsayılan: 'production' */
  mode?: 'production' | 'test'
  /** İstek zaman aşımı (ms). Varsayılan: 10000 */
  timeout?: number
}

export interface LogPayload {
  /** Bildirim başlığı */
  title: string
  /** Bildirim mesajı */
  message: string
}

export interface SendPayload extends LogPayload {
  /** Log seviyesi */
  level: LogLevel
}

export interface TriggerResponse {
  message: string
  data: {
    title: string
    message: string
    level: string
  }
}

export class SistemTakipError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public details?: any
  ) {
    super(message)
    this.name = 'SistemTakipError'
  }
}

export const API_URLS: Record<NonNullable<SistemTakipConfig['mode']>, string> = {
  production: 'https://live.sistemtakip.com/api',
  test: 'http://localhost/api',
}
