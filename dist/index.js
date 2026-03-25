'use strict';

var axios = require('axios');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

var axios__default = /*#__PURE__*/_interopDefault(axios);

// src/client.ts

// src/types.ts
var SistemTakipError = class extends Error {
  constructor(message, statusCode, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.name = "SistemTakipError";
  }
};
var API_URLS = {
  production: "https://live.sistemtakip.com/api",
  test: "http://localhost/api"
};

// src/client.ts
var SistemTakipClient = class {
  constructor(config) {
    this.apiKey = config.apiKey;
    const baseURL = API_URLS[config.mode ?? "production"];
    this.http = axios__default.default.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      timeout: config.timeout ?? 1e4
    });
    this.http.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          const data = error.response.data;
          throw new SistemTakipError(
            data?.message || error.message,
            error.response.status,
            data
          );
        }
        throw new SistemTakipError(error.message, 0);
      }
    );
  }
  async trigger(title, message, level) {
    const response = await this.http.post(
      `/sdk/log/${this.apiKey}`,
      { title, message, level }
    );
    return response.data;
  }
};

// src/sistemtakip.ts
var SistemTakip = class {
  constructor(config) {
    this.client = new SistemTakipClient(config);
  }
  /** Bilgilendirme bildirimi gönder */
  info(payload) {
    return this.client.trigger(payload.title, payload.message, "info");
  }
  /** Uyarı bildirimi gönder */
  warn(payload) {
    return this.client.trigger(payload.title, payload.message, "warn");
  }
  /** Hata bildirimi gönder */
  error(payload) {
    return this.client.trigger(payload.title, payload.message, "error");
  }
  /** Kritik hata bildirimi gönder (acil bildirim) */
  critical(payload) {
    return this.client.trigger(payload.title, payload.message, "critical");
  }
  /** Onay/başarı bildirimi gönder */
  confirm(payload) {
    return this.client.trigger(payload.title, payload.message, "confirm");
  }
  /** Debug bildirimi gönder */
  debug(payload) {
    return this.client.trigger(payload.title, payload.message, "debug");
  }
  /** Özel seviyede bildirim gönder */
  send(payload) {
    return this.client.trigger(payload.title, payload.message, payload.level);
  }
};

exports.SistemTakip = SistemTakip;
exports.SistemTakipClient = SistemTakipClient;
exports.SistemTakipError = SistemTakipError;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map