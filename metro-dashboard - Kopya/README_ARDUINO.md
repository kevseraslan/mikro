# Arduino Sensör Entegrasyonu

Bu proje, Arduino sensörlerinden gelen verileri web arayüzünde canlı grafiklerle göstermek için tasarlanmıştır.

## 🛠️ Gerekli Donanım

- Arduino Uno/Nano/Mega
- DHT22 sıcaklık ve nem sensörü
- MQ2 gaz sensörü
- USB kablosu
- Breadboard ve jumper kablolar

## 📋 Kurulum Adımları

### 1. Arduino Kurulumu

1. **Arduino IDE'yi indirin ve kurun**
   - [Arduino IDE](https://www.arduino.cc/en/software) adresinden indirin

2. **Gerekli kütüphaneleri yükleyin**
   - Arduino IDE'de `Araçlar > Kütüphane Yöneticisi` menüsüne gidin
   - Aşağıdaki kütüphaneleri arayın ve yükleyin:
     - `DHT sensor library` (Adafruit)
     - `MQ2` (MQ2 gaz sensörü için)

3. **Arduino kodunu yükleyin**
   - `arduino_sensors.ino` dosyasını Arduino IDE'de açın
   - Arduino'nuzu USB ile bilgisayara bağlayın
   - Doğru portu seçin (`Araçlar > Port`)
   - Kodu Arduino'ya yükleyin

### 2. Sensör Bağlantıları

```
DHT22 Sensörü:
- VCC → Arduino 5V
- GND → Arduino GND
- DATA → Arduino Pin 2

MQ2 Gaz Sensörü:
- VCC → Arduino 5V
- GND → Arduino GND
- AOUT → Arduino A0
```

### 3. Python Flask Server Kurulumu

1. **Python gereksinimlerini yükleyin**
   ```bash
   pip install -r requirements.txt
   ```

2. **Flask server'ı başlatın**
   ```bash
   python arduino_server.py
   ```

3. **Port ayarlarını kontrol edin**
   - `arduino_server.py` dosyasında `SERIAL_PORT` değişkenini kontrol edin
   - Windows: `COM3`, `COM4`, vb.
   - Linux/Mac: `/dev/ttyUSB0`, `/dev/ttyACM0`, vb.

### 4. React Uygulamasını Başlatın

```bash
npm run dev
```

## 🚀 Kullanım

1. **Arduino'yu bilgisayara bağlayın**
2. **Flask server'ı başlatın**: `python arduino_server.py`
3. **React uygulamasını başlatın**: `npm run dev`
4. **Tarayıcıda açın**: `http://localhost:3000`
5. **Sidebar'dan "Arduino Sensörler" sayfasına gidin**

## 📊 Özellikler

### Canlı Veri Gösterimi
- Sıcaklık (°C)
- Nem (%)
- Gaz seviyesi
- Gerçek zamanlı grafikler
- 2 saniyede bir güncelleme

### Grafik Türleri
- **Area Chart**: Sıcaklık ve nem trendleri
- **Line Chart**: Gaz seviyesi trendi
- **Uyarı çizgileri**: Tehlikeli seviyeler için

### Durum Göstergeleri
- Bağlantı durumu (Arduino bağlı/değil)
- Sensör değerlerinin normal/uyarı/tehlikeli durumları
- Simüle modu (Arduino bağlantısı yoksa)

## 🔧 Sorun Giderme

### Arduino Bağlantı Sorunları
1. **Port bulunamıyor**: Arduino IDE'de doğru portu seçin
2. **Veri okunamıyor**: Sensör bağlantılarını kontrol edin
3. **Hatalı veri**: Sensör kütüphanelerinin güncel olduğundan emin olun

### Flask Server Sorunları
1. **Port hatası**: `arduino_server.py`'deki `SERIAL_PORT` değerini kontrol edin
2. **CORS hatası**: Flask-CORS kütüphanesinin yüklü olduğundan emin olun
3. **Bağlantı reddedildi**: Firewall ayarlarını kontrol edin

### React Uygulama Sorunları
1. **API hatası**: Flask server'ın çalıştığından emin olun
2. **Grafik güncellenmiyor**: Tarayıcı konsolunu kontrol edin
3. **Simüle modu**: Arduino bağlantısı yoksa otomatik olarak simüle moduna geçer

## 📝 API Endpoints

- `GET /api/sensors` - Tüm sensör verilerini getir
- `GET /api/sensors/temperature` - Sıcaklık verisi
- `GET /api/sensors/humidity` - Nem verisi
- `GET /api/sensors/gas` - Gaz verisi

## 🔄 Veri Formatı

Arduino'dan gelen veri formatı:
```
TEMP:25.5,HUM:60.2,GAS:150
```

API'den dönen JSON formatı:
```json
{
  "temperature": 25.5,
  "humidity": 60.2,
  "gas": 150,
  "timestamp": "2024-01-15T10:30:45.123Z"
}
```

## 🎯 Gelecek Geliştirmeler

- WebSocket desteği (gerçek zamanlı veri)
- Veri kaydetme (veritabanı entegrasyonu)
- Alarm sistemi (e-posta/SMS bildirimleri)
- Mobil uygulama desteği
- Çoklu Arduino desteği
- Veri analizi ve raporlama

## 📞 Destek

Sorun yaşarsanız:
1. Arduino IDE Serial Monitor'ü kontrol edin
2. Flask server loglarını inceleyin
3. Tarayıcı geliştirici araçlarını kontrol edin
4. Sensör bağlantılarını tekrar kontrol edin



