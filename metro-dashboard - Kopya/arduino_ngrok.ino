#include <DHT.h>
#include <MQ2.h>

// Pin tanımlamaları
#define DHT_PIN 2        // DHT22 sensör pini
#define MQ2_PIN A0       // MQ2 gaz sensör pini
#define DHT_TYPE DHT22   // DHT22 sensör tipi

// Sensör nesneleri
DHT dht(DHT_PIN, DHT_TYPE);
MQ2 mq2(MQ2_PIN);

// Sensör verileri
float temperature, humidity, gasLevel;

void setup() {
  // Serial başlatma
  Serial.begin(9600);
  
  // Sensörleri başlatma
  dht.begin();
  mq2.begin();
  
  Serial.println("Arduino Sensör Sistemi Başlatıldı");
  Serial.println("DHT22 ve MQ2 sensörler hazır");
  Serial.println("------------------------");
}

void loop() {
  // DHT22'den sıcaklık ve nem okuma
  temperature = dht.readTemperature();
  humidity = dht.readHumidity();
  
  // MQ2'den gaz seviyesi okuma
  gasLevel = mq2.readLPG(); // LPG gaz seviyesi (ppm)
  
  // Veri kontrolü
  if (isnan(temperature) || isnan(humidity)) {
    Serial.println("DHT22 sensör okuma hatası!");
    return;
  }
  
  // Verileri Node.js server formatında gönderme
  Serial.print("sicaklik=");
  Serial.print(temperature, 1);  // 1 ondalık basamak
  Serial.print("&nem=");
  Serial.print(humidity, 1);     // 1 ondalık basamak
  Serial.print("&gaz=");
  Serial.println(gasLevel, 0);   // Tam sayı
  
  // Debug bilgisi
  Serial.print("Sıcaklık: ");
  Serial.print(temperature);
  Serial.print("°C, Nem: ");
  Serial.print(humidity);
  Serial.print("%, Gaz: ");
  Serial.print(gazLevel);
  Serial.println(" ppm");
  
  // 2 saniye bekleme
  delay(2000);
}













