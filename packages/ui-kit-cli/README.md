# Kryptaren UI CLI

Untitled UI CLI yaklaşımının Kryptaren’e uyarlanmış, bağımsız çekirdeğidir. Nuxt/Vue birincil hedef; React/Next desteği korunur. CLI yalnızca yerel adapter ve proje sözleşmesi üretir: dış CDN, telemetri, üçüncü taraf ikon kütüphanesi, lisans/pro erişimi ve onboarding sayfaları yoktur.

Kryptaren Materials için ticari lisans review süreci ayrıdır. Bu preview, onaylı bir ticari kullanım lisansı vermez; üretim/ticari kullanım için ayrı yazılı onay gerekir.

## Kullanım

```sh
node bin/kryptaren-ui.mjs init --dir ./my-nuxt-app
node bin/kryptaren-ui.mjs add shell sidebar theme --dir ./my-nuxt-app
node bin/kryptaren-ui.mjs search sidebar
node bin/kryptaren-ui.mjs doctor --dir ./my-nuxt-app
```

`init` mevcut Nuxt, Next veya Vite yapılandırmasını algılar ve `kryptaren.config.json` oluşturur. `add` varsayılan olarak mevcut dosyaları korur; değiştirme açıkça `--overwrite` ile istenir. Üretilen adapter'lar `@kryptaren/ui-kit/vue` ve `@kryptaren/ui-kit/theme` girişlerini kullanır; kit kaynak kodunu kopyalamaz.

## Commercial licensing

This package is proprietary. Public download does not grant commercial use. See [LICENSE](LICENSE).
