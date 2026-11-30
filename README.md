# Finans Yönetimi Uygulaması — Context API

Context API ile global state yönetimi yapılan bir gelir–gider takip uygulaması. Giriş/kayıt akışı, kategoriler, harcama ekleme ve sekmeli ana ekran içerir.

![Uygulama ekranı](docs/ekran.png)

## Neler var

- `AppProvider` ile uygulama genelinde paylaşılan state (giriş durumu, harcamalar, kategoriler)
- Giriş yapılıp yapılmamasına göre değişen navigasyon (Launch → Login/Sign Up → Ana ekran)
- Bottom Tabs: Home, Analysis, Transaction, Categories, Profile
- Kategoriye göre harcama listeleme ve yeni harcama ekleme
- Özel `FinButton`, `FinInput`, `CustomModal` gibi ortak UI component'leri

## Çalıştırma

```bash
npm install
npx react-native start
npx react-native run-android
```
