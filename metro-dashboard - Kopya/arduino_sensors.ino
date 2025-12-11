#include <DHT.h>
#include <MQ2.h>

// Sensör pinleri
#define DHT_PIN 2        // DHT22 sensörü için pin
#define MQ2_PIN A0       // MQ2 gaz sensörü için analog pin
#define DHT_TYPE DHT22   // DHT22 sensör tipi

// Sensör nesneleri
DHT dht(DHT_PIN, DHT_TYPE);
MQ2 mq2(MQ2_PIN);

// Değişkenler
float temperature, humidity, gasValue;
unsigned long lastReadTime = 0;
const unsigned long readInterval = 2000; // 2 saniye

void setup() {
  Serial.begin(9600);
  
  // Sensörleri başlat
  dht.begin();
  mq2.begin();
  
  Serial.println("Arduino Sensör Sistemi Başlatıldı");
  Serial.println("Format: TEMP:XX.X,HUM:XX.X,GAS:XXX");
}

void loop() {
  unsigned long currentTime = millis();
  
  // Her 2 saniyede bir sensör verilerini oku
  if (currentTime - lastReadTime >= readInterval) {
    readSensors();
    sendData();
    lastReadTime = currentTime;
  }
}

void readSensors() {
  // Sıcaklık ve nem oku
  temperature = dht.readTemperature();
  humidity = dht.readHumidity();
  
  // Gaz sensörü oku
  gasValue = mq2.readSmoke();
  
  // Hata kontrolü
  if (isnan(temperature) || isnan(humidity)) {
    Serial.println("DHT sensörü okuma hatası!");
    temperature = 0;
    humidity = 0;
  }
  
  if (isnan(gasValue)) {
    Serial.println("MQ2 sensörü okuma hatası!");
    gasValue = 0;
  }
}

void sendData() {
  // Veriyi formatla ve gönder
  Serial.print("TEMP:");
  Serial.print(temperature, 1);
  Serial.print(",HUM:");
  Serial.print(humidity, 1);
  Serial.print(",GAS:");
  Serial.println(gasValue, 1);
}
