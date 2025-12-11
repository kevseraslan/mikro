# 🔧 Arduino Sensör Entegrasyonu Kurulum Rehberi

## 📋 Gereksinimler

### Donanım:
- Arduino Uno/Nano/Mega
- DHT22 sıcaklık ve nem sensörü
- MQ2 gaz sensörü
- Jumper kablolar
- Breadboard

### Yazılım:
- Arduino IDE
- Python 3.7+
- Node.js (zaten kurulu)

## 🔌 Bağlantı Şeması

### DHT22 Bağlantısı:
```
DHT22 VCC → Arduino 5V
DHT22 GND → Arduino GND
DHT22 DATA → Arduino Pin 2
```

### MQ2 Bağlantısı:
```
MQ2 VCC → Arduino 5V
MQ2 GND → Arduino GND
MQ2 AOUT → Arduino A0
```

## 📚 Arduino Kütüphaneleri

Arduino IDE'de şu kütüphaneleri yükleyin:

1. **DHT sensor library** (Adafruit)
   - Sketch → Include Library → Manage Libraries
   - "DHT" arayın ve "DHT sensor library" yükleyin

2. **MQ2 Gas Sensor Library**
   - "MQ2" arayın ve "MQ2 Gas Sensor Library" yükleyin

## 🚀 Kurulum Adımları

### 1. Arduino Kodu Yükleme:
1. `arduino_ngrok.ino` dosyasını Arduino IDE'de açın
2. Arduino'nuzu USB ile bağlayın
3. Doğru portu seçin (COM6)
4. Kodu yükleyin (Upload)

### 2. Python Bağımlılıkları:
```bash
pip install -r requirements_arduino.txt
```

### 3. Node.js Server Çalıştırma:
```bash
node server.js
```

### 4. Arduino Veri Aktarıcısı:
```bash
python arduino_to_nodejs.py
```

## 🔍 Test ve Doğrulama

### Arduino Serial Monitor:
- Arduino IDE'de Serial Monitor'ı açın
- 9600 baud rate seçin
- Şu formatta veri görmelisiniz:
```
sicaklik=25.5&nem=60.2&gaz=100
```

### Python Script Çıktısı:
```
🚀 Arduino Sensör Veri Aktarıcısı Başlatıldı
📡 Node.js Server: http://localhost:3000/veri
==================================================
✅ Arduino'ya bağlandı: COM6
📥 Arduino'dan gelen veri: sicaklik=25.5&nem=60.2&gaz=100
✅ Veri gönderildi: {'sicaklik': 25.5, 'nem': 60.2, 'gaz': 100}
🕐 18:25:30 - Veri başarıyla aktarıldı
```

### Web Sayfası:
- `http://localhost:3000` adresini açın
- Verilerin gerçek zamanlı güncellendiğini görün

## 🐛 Sorun Giderme

### Arduino Bağlantı Hatası:
```bash
❌ Arduino bağlantı hatası: [Errno 2] No such file or directory
```
**Çözüm**: Arduino port numarasını kontrol edin (COM6 yerine COM3, COM4 olabilir)

### Sensör Okuma Hatası:
```
DHT22 sensör okuma hatası!
```
**Çözüm**: 
- Bağlantıları kontrol edin
- Sensör pin numarasını doğrulayın
- Sensör güç beslemesini kontrol edin

### Node.js Bağlantı Hatası:
```
❌ Bağlantı hatası: HTTPConnectionPool
```
**Çözüm**: Node.js server'ın çalıştığından emin olun

## 📊 Veri Formatı

Arduino'dan gelen veri formatı:
```
sicaklik=25.5&nem=60.2&gaz=100
```

Bu veri otomatik olarak parse edilir ve Node.js server'a gönderilir.

## ⚡ Performans

- **Veri güncelleme sıklığı**: Her 2 saniyede
- **Web sayfası yenileme**: Her 5 saniyede
- **Veri aktarım gecikmesi**: <100ms

## 🔄 Otomatik Başlatma

Windows'ta otomatik başlatma için:
1. `arduino_to_nodejs.py` için .bat dosyası oluşturun
2. Task Scheduler ile otomatik başlatın

## 📞 Destek

Sorun yaşarsanız:
1. Serial Monitor çıktısını kontrol edin
2. Python script hata mesajlarını inceleyin
3. Node.js server loglarını kontrol edin
4. Bağlantıları tekrar kontrol edin













