// Arduino Basit Test Kodu
// Bu kod Arduino'nun çalışıp çalışmadığını test etmek için

void setup() {
  Serial.begin(9600);
  Serial.println("Arduino Test Başladı");
  delay(1000);
}

void loop() {
  // Basit sensör simülasyonu
  int temperature = random(20, 35);  // 20-35°C arası
  int humidity = random(40, 80);     // 40-80% arası
  int gas = random(50, 200);         // 50-200 arası
  
  // Veriyi formatla ve gönder
  Serial.print("TEMP:");
  Serial.print(temperature);
  Serial.print(",HUM:");
  Serial.print(humidity);
  Serial.print(",GAS:");
  Serial.println(gas);
  
  delay(2000);  // 2 saniye bekle
}



