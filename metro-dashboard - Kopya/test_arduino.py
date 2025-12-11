import serial
import time

try:
    # Arduino'ya bağlan
    ser = serial.Serial('COM6', 9600, timeout=1)
    print("Arduino bağlandı: COM6")
    print("5 veri okuyacağım...")
    
    for i in range(5):
        try:
            data = ser.readline().decode('utf-8', errors='ignore').strip()
            if data:
                print(f"Veri {i+1}: {data}")
            else:
                print(f"Veri {i+1}: Boş veri")
        except Exception as e:
            print(f"Veri {i+1} okuma hatası: {e}")
        
        time.sleep(1)
    
    ser.close()
    print("Test tamamlandı")
    
except Exception as e:
    print(f"Arduino bağlantı hatası: {e}")



