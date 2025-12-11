import serial
import time
import requests
import re
from datetime import datetime

# Arduino bağlantı ayarları
SERIAL_PORT = 'COM6'  # Arduino portu (Windows için COM6)
BAUD_RATE = 9600

# Node.js server URL'i
NODEJS_URL = 'http://localhost:3000/veri'

def connect_arduino():
    """Arduino'ya bağlan"""
    try:
        arduino = serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=1)
        time.sleep(2)  # Arduino'nun hazır olmasını bekle
        print(f"✅ Arduino'ya bağlandı: {SERIAL_PORT}")
        return arduino
    except serial.SerialException as e:
        print(f"❌ Arduino bağlantı hatası: {e}")
        return None

def parse_arduino_data(data):
    """Arduino'dan gelen veriyi parse et"""
    try:
        # sicaklik=X&nem=Y&gaz=Z formatını parse et
        pattern = r'sicaklik=([\d.]+)&nem=([\d.]+)&gaz=([\d.]+)'
        match = re.search(pattern, data)
        
        if match:
            sicaklik = float(match.group(1))
            nem = float(match.group(2))
            gaz = float(match.group(3))
            
            return {
                'sicaklik': sicaklik,
                'nem': nem,
                'gaz': gaz
            }
        else:
            print(f"⚠️ Veri formatı tanınmadı: {data.strip()}")
            return None
            
    except Exception as e:
        print(f"❌ Veri parse hatası: {e}")
        return None

def send_to_nodejs(sensor_data):
    """Verileri Node.js server'a gönder"""
    try:
        params = {
            'sicaklik': sensor_data['sicaklik'],
            'nem': sensor_data['nem'],
            'gaz': sensor_data['gaz']
        }
        
        response = requests.get(NODEJS_URL, params=params, timeout=5)
        
        if response.status_code == 200:
            print(f"✅ Veri gönderildi: {params}")
            return True
        else:
            print(f"❌ Server hatası: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Bağlantı hatası: {e}")
        return False

def main():
    """Ana fonksiyon"""
    print("🚀 Arduino Sensör Veri Aktarıcısı Başlatıldı")
    print(f"📡 Node.js Server: {NODEJS_URL}")
    print("=" * 50)
    
    # Arduino'ya bağlan
    arduino = connect_arduino()
    if not arduino:
        print("❌ Arduino bağlantısı kurulamadı. Program sonlandırılıyor.")
        return
    
    try:
        while True:
            if arduino.in_waiting > 0:
                # Arduino'dan veri oku
                data = arduino.readline().decode('utf-8').strip()
                
                if data:
                    print(f"📥 Arduino'dan gelen veri: {data}")
                    
                    # Veriyi parse et
                    sensor_data = parse_arduino_data(data)
                    
                    if sensor_data:
                        # Node.js'e gönder
                        if send_to_nodejs(sensor_data):
                            timestamp = datetime.now().strftime("%H:%M:%S")
                            print(f"🕐 {timestamp} - Veri başarıyla aktarıldı")
                        else:
                            print("❌ Veri aktarımı başarısız")
                    
                    print("-" * 30)
            
            time.sleep(0.1)  # CPU kullanımını azalt
            
    except KeyboardInterrupt:
        print("\n🛑 Program kullanıcı tarafından durduruldu")
    except Exception as e:
        print(f"❌ Beklenmeyen hata: {e}")
    finally:
        if arduino and arduino.is_open:
            arduino.close()
            print("🔌 Arduino bağlantısı kapatıldı")

if __name__ == "__main__":
    main()













