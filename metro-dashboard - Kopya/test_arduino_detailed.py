import serial
import time

try:
    # Arduino'ya bağlan
    ser = serial.Serial('COM6', 9600, timeout=1)
    print("Arduino bağlandı: COM6")
    print("10 veri okuyacağım...")
    
    for i in range(10):
        try:
            # Ham veriyi oku
            raw_data = ser.readline()
            print(f"Ham veri {i+1}: {raw_data}")
            
            # UTF-8 olarak decode et
            try:
                decoded_data = raw_data.decode('utf-8').strip()
                print(f"Decoded veri {i+1}: '{decoded_data}'")
            except UnicodeDecodeError:
                # Farklı encoding'ler dene
                try:
                    decoded_data = raw_data.decode('latin-1').strip()
                    print(f"Latin-1 decoded veri {i+1}: '{decoded_data}'")
                except:
                    print(f"Decode hatası {i+1}: {raw_data}")
            
        except Exception as e:
            print(f"Veri {i+1} okuma hatası: {e}")
        
        time.sleep(0.5)
    
    ser.close()
    print("Test tamamlandı")
    
except Exception as e:
    print(f"Arduino bağlantı hatası: {e}")



