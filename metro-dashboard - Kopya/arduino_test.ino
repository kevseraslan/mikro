// Arduino Test Kodu - Basit sensör simülasyonu
// Bu kod Arduino'nun çalışıp çalışmadığını test etmek için

void setup() {
  Serial.begin(9600);
  Serial.println("Arduino Test Sistemi Başlatıldı");
  Serial.println("Format: TEMP:XX.X,HUM:XX.X,GAS:XXX");
}

void loop() {
  // Simüle edilmiş sensör verileri (gerçek sensörleriniz varsa bunları değiştirin)
  float temperature = 20.0 + random(-5, 10);  // 15-30°C arası
  float humidity = 40.0 + random(-10, 20);    // 30-60% arası
  float gas = 100.0 + random(-50, 100);       // 50-200 arası
  
  // Veriyi formatla ve gönder
  Serial.print("TEMP:");
  Serial.print(temperature, 1);
  Serial.print(",HUM:");
  Serial.print(humidity, 1);
  Serial.print(",GAS:");
  Serial.println(gas, 1);
  
  delay(2000);  // 2 saniye bekle
}



