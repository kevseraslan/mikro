# 🌡️ Arduino Sensör Veri Sunucusu

Bu proje, Arduino'dan gelen sensör verilerini (sıcaklık, nem, gaz) alan ve web sayfasında gösteren bir Node.js Express sunucusudur.

## 🚀 Özellikler

- **Real-time veri alma**: Arduino'dan gelen sensör verilerini anında işler
- **Modern web arayüzü**: Responsive tasarım ile güzel görünüm
- **Otomatik yenileme**: Sayfa her 5 saniyede otomatik yenilenir
- **Production-ready**: Hata yönetimi ve graceful shutdown
- **Türkçe arayüz**: Tamamen Türkçe kullanıcı deneyimi

## 📋 Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn

## 🛠️ Kurulum

1. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

2. **Geliştirme modunda çalıştırın:**
   ```bash
   npm run dev
   ```

3. **Production modunda çalıştırın:**
   ```bash
   npm start
   ```

## 🌐 Kullanım

### Ana Sayfa
- **URL**: `http://localhost:3000/`
- **Açıklama**: Sensör verilerini güzel kartlar halinde gösterir
- **Özellik**: Otomatik yenileme, responsive tasarım

### Veri Endpoint
- **URL**: `http://localhost:3000/veri`
- **Method**: GET
- **Query Parametreleri**:
  - `sicaklik`: Sıcaklık değeri (°C)
  - `nem`: Nem değeri (%)
  - `gaz`: Gaz değeri (ppm)

### Örnek Kullanım

```bash
# Tüm sensör verilerini gönder
curl "http://localhost:3000/veri?sicaklik=25&nem=60&gaz=100"

# Sadece sıcaklık gönder
curl "http://localhost:3000/veri?sicaklik=30"

# Sıcaklık ve nem gönder
curl "http://localhost:3000/veri?sicaklik=28&nem=55"
```

## 🔧 Arduino Entegrasyonu

Arduino kodunuzda sensör verilerini şu formatta gönderin:

```cpp
// Arduino Serial Monitor çıktısı
Serial.print("sicaklik=");
Serial.print(temperature);
Serial.print("&nem=");
Serial.print(humidity);
Serial.print("&gaz=");
Serial.println(gasLevel);
```

## 📱 Web Arayüzü

- **Responsive tasarım**: Mobil ve masaüstü uyumlu
- **Modern görünüm**: Gradient arka plan ve gölgeli kartlar
- **Gerçek zamanlı güncelleme**: Her 5 saniyede otomatik yenileme
- **Türkçe arayüz**: Tamamen Türkçe metinler

## 🚨 Hata Yönetimi

- **Veri doğrulama**: Gelen veriler otomatik olarak kontrol edilir
- **Hata logları**: Console'da detaylı hata bilgileri
- **Graceful shutdown**: Güvenli sunucu kapatma

## 🔄 API Endpoints

| Endpoint | Method | Açıklama | Örnek |
|----------|--------|----------|-------|
| `/` | GET | Ana sayfa - Sensör verilerini göster | `http://localhost:3000/` |
| `/veri` | GET | Sensör verilerini al ve sakla | `http://localhost:3000/veri?sicaklik=25&nem=60&gaz=100` |

## 📊 Veri Formatı

```json
{
  "sicaklik": 25.5,
  "nem": 60.2,
  "gaz": 100.0,
  "timestamp": "01.09.2025 17:30:45"
}
```

## 🚀 Production Deployment

1. **Environment variables ekleyin:**
   ```bash
   export NODE_ENV=production
   export PORT=3000
   ```

2. **PM2 ile çalıştırın:**
   ```bash
   npm install -g pm2
   pm2 start server.js --name "arduino-sensor-server"
   ```

3. **Nginx reverse proxy ekleyin** (opsiyonel)

## 🐛 Sorun Giderme

### Port 3000 kullanımda
```bash
# Port kullanımını kontrol edin
netstat -an | findstr :3000

# Çalışan process'i sonlandırın
taskkill /f /im node.exe
```

### Veri gelmiyor
1. Arduino bağlantısını kontrol edin
2. Serial Monitor'da veri çıktısını kontrol edin
3. Server loglarını inceleyin

## 📝 Lisans

MIT License

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 Destek

Herhangi bir sorun yaşarsanız:
1. GitHub Issues'da sorun bildirin
2. README'yi tekrar kontrol edin
3. Console loglarını inceleyin













