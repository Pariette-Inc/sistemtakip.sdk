# CLAUDE.md - SistemTakip SDK

> TypeScript SDK — Node.js
> npm: @sistemtakip/sdk

## Proje Tanımı

`@sistemtakip/sdk`, geliştiricilerin kendi projelerinden SistemTakip'e log ve bildirim göndermesini sağlayan TypeScript SDK'dır.

Temel endpoint: `POST /sdk/log/{api_key}` (SDK log trigger — `st_` önekli SDK anahtarı)

## Dokümantasyon Kuralı (ZORUNLU)

Bu projede yapılan her geliştirme (yeni metod, parametre değişikliği, davranış değişikliği) aşağıdaki dosyalarda da güncellenmelidir:

1. **`sistemtakip.sdk/README.md`** — SDK'nın resmi dokümantasyonu.
2. **`sistemtakip.web/public/docs/tr/sdk-node.md`** — Türkçe döküman.
3. **`sistemtakip.web/public/docs/en/sdk-node.md`** — İngilizce döküman.

### Akış
```
SDK'da geliştirme yap
  → README.md güncelle
  → sistemtakip.web public/docs/ güncelle (tr + en)
  → npm version patch/minor && npm publish
  → git commit & push
```

## API URL'leri (Sabit)

- Production: `https://live.sistemtakip.com/api`
- Test: `http://localhost/api`
- Değiştirilemez, SDK içinde hardcoded.

## Yapılmaması Gerekenler

- Auth token veya Sanctum token SDK'da OLMAYACAK (trigger endpoint public'tir)
- SDK anahtarı CRUD işlemleri SDK'da OLMAYACAK (dashboard üzerinden yapılır)
- apiKey dışında kullanıcı kimlik doğrulaması OLMAYACAK

## Build & Publish

```bash
npm run build        # tsup ile ESM + CJS + DTS
npm version patch    # versiyon artır
npm publish          # npm'e yayınla
```

## Kaynak Yapısı

```
src/
├── index.ts          → Public exports
├── sistemtakip.ts    → Ana SistemTakip sınıfı (info, warn, error, critical, confirm, debug, send)
├── client.ts         → Axios HTTP client (trigger metodu)
└── types.ts          → SistemTakipConfig, LogPayload, SendPayload, TriggerResponse, SistemTakipError
```
