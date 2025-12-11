from flask import Flask, jsonify, render_template
from flask_cors import CORS
import serial
import json
import time
import threading
from datetime import datetime
import re

app = Flask(__name__)
CORS(app)  # CORS desteği ekle

# Arduino bağlantısı için seri port ayarları
SERIAL_PORT = 'COM6'  # Arduino'nuzun bağlı olduğu port
BAUD_RATE = 115200

# Sensör verilerini saklamak için global değişkenler
sensor_data = {
    'temperature': 0,
    'humidity': 0,
    'gas': 0,
    'timestamp': datetime.now().isoformat()
}

# Arduino bağlantısı
arduino = None

def connect_arduino():
    """Arduino'ya bağlan"""
    global arduino
    try:
        arduino = serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=1)
        print(f"Arduino bağlandı: {SERIAL_PORT}")
        return True
    except Exception as e:
        print(f"Arduino bağlantı hatası: {e}")
        return Falseana sayfa da

def parse_arduino_data(data_string):
    """Arduino'dan gelen veriyi parse et"""
    try:
        # Arduino'dan gelen veri formatı: "TEMP:25.5,HUM:60.2,GAS:150"
        data = {}
        
        # Sıcaklık değerini bul
        temp_match = re.search(r'TEMP:([\d.]+)', data_string)
        if temp_match:
            data['temperature'] = float(temp_match.group(1))
        
        # Nem değerini bul
        hum_match = re.search(r'HUM:([\d.]+)', data_string)
        if hum_match:
            data['humidity'] = float(hum_match.group(1))
        
        # Gaz değerini bul
        gas_match = re.search(r'GAS:([\d.]+)', data_string)
        if gas_match:
            data['gas'] = float(gas_match.group(1))
        
        return data
    except Exception as e:
        print(f"Veri parse hatası: {e}")
        return None

def read_arduino_data():
    """Arduino'dan sürekli veri oku"""
    global sensor_data, arduino
    
    while True:
        try:
            if arduino and arduino.is_open:
                if arduino.in_waiting > 0:
                    data = arduino.readline().decode('utf-8').strip()
                    if data:
                        parsed_data = parse_arduino_data(data)
                        if parsed_data:
                            sensor_data.update(parsed_data)
                            sensor_data['timestamp'] = datetime.now().isoformat()
                            print(f"Yeni veri: {sensor_data}")
            else:
                # Arduino bağlantısı yoksa simüle edilmiş veri kullan
                import random
                sensor_data = {
                    'temperature': round(20 + random.uniform(-5, 15), 1),
                    'humidity': round(40 + random.uniform(-20, 30), 1),
                    'gas': round(100 + random.uniform(-50, 100), 1),
                    'timestamp': datetime.now().isoformat()
                }
                print(f"Simüle edilmiş veri: {sensor_data}")
            
            time.sleep(2)  # 2 saniye bekle
            
        except Exception as e:
            print(f"Veri okuma hatası: {e}")
            time.sleep(5)

# API Endpoints
@app.route('/')
def index():
    """Ana sayfa"""
    return jsonify({
        'message': 'Arduino Sensor API',
        'endpoints': {
            '/api/sensors': 'Tüm sensör verilerini getir',
            '/api/sensors/temperature': 'Sıcaklık verisi',
            '/api/sensors/humidity': 'Nem verisi',
            '/api/sensors/gas': 'Gaz verisi'
        }
    })

@app.route('/api/sensors')
def get_sensors():
    """Tüm sensör verilerini getir"""
    return jsonify(sensor_data)

@app.route('/api/sensors/temperature')
def get_temperature():
    """Sıcaklık verisini getir"""
    return jsonify({
        'temperature': sensor_data['temperature'],
        'timestamp': sensor_data['timestamp']
    })

@app.route('/api/sensors/humidity')
def get_humidity():
    """Nem verisini getir"""
    return jsonify({
        'humidity': sensor_data['humidity'],
        'timestamp': sensor_data['timestamp']
    })

@app.route('/api/sensors/gas')
def get_gas():
    """Gaz verisini getir"""
    return jsonify({
        'gas': sensor_data['gas'],
        'timestamp': sensor_data['timestamp']
    })

if __name__ == '__main__':
    # Arduino bağlantısını dene
    if not connect_arduino():
        print("Arduino bağlantısı başarısız. Simüle edilmiş veri kullanılacak.")
    
    # Arduino veri okuma thread'ini başlat
    arduino_thread = threading.Thread(target=read_arduino_data, daemon=True)
    arduino_thread.start()
    
    print("Flask server başlatılıyor...")
    print("API endpoint'leri:")
    print("  - http://localhost:5000/api/sensors")
    print("  - http://localhost:5000/api/sensors/temperature")
    print("  - http://localhost:5000/api/sensors/humidity")
    print("  - http://localhost:5000/api/sensors/gas")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
