// Arduino sensör verilerini çekmek için servis

export interface ArduinoSensorData {
  temperature: number;
  humidity: number;
  gas: number;
  timestamp: string;
}

export interface SensorHistory {
  timestamp: string;
  value: number;
}

class ArduinoService {
  private baseUrl = 'https://c5bec6852b47.ngrok-free.app/api';
  private historyData: { [key: string]: SensorHistory[] } = {
    temperature: [],
    humidity: [],
    gas: []
  };

  // Tüm sensör verilerini getir
  async getAllSensors(): Promise<ArduinoSensorData> {
    try {
      const response = await fetch(`${this.baseUrl}/sensors`);
      const data = await response.json();
      
      // Geçmiş verileri güncelle
      this.updateHistory('temperature', data.temperature, data.timestamp);
      this.updateHistory('humidity', data.humidity, data.timestamp);
      this.updateHistory('gas', data.gas, data.timestamp);
      
      return data;
    } catch (error) {
      console.error('Sensör verileri alınamadı:', error);
      throw error;
    }
  }

  // Sıcaklık verisini getir
  async getTemperature(): Promise<{ temperature: number; timestamp: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/sensors/temperature`);
      const data = await response.json();
      
      this.updateHistory('temperature', data.temperature, data.timestamp);
      return data;
    } catch (error) {
      console.error('Sıcaklık verisi alınamadı:', error);
      throw error;
    }
  }

  // Nem verisini getir
  async getHumidity(): Promise<{ humidity: number; timestamp: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/sensors/humidity`);
      const data = await response.json();
      
      this.updateHistory('humidity', data.humidity, data.timestamp);
      return data;
    } catch (error) {
      console.error('Nem verisi alınamadı:', error);
      throw error;
    }
  }

  // Gaz verisini getir
  async getGas(): Promise<{ gas: number; timestamp: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/sensors/gas`);
      const data = await response.json();
      
      this.updateHistory('gas', data.gas, data.timestamp);
      return data;
    } catch (error) {
      console.error('Gaz verisi alınamadı:', error);
      throw error;
    }
  }

  // Geçmiş verileri güncelle (son 50 veri)
  private updateHistory(sensorType: string, value: number, timestamp: string) {
    this.historyData[sensorType].push({ timestamp, value });
    
    // Son 50 veriyi tut
    if (this.historyData[sensorType].length > 50) {
      this.historyData[sensorType] = this.historyData[sensorType].slice(-50);
    }
  }

  // Geçmiş verileri getir
  getHistory(sensorType: string): SensorHistory[] {
    return this.historyData[sensorType] || [];
  }

  // Tüm geçmiş verileri getir
  getAllHistory(): { [key: string]: SensorHistory[] } {
    return this.historyData;
  }

  // WebSocket bağlantısı (opsiyonel)
  connectWebSocket(callback: (data: ArduinoSensorData) => void) {
    // WebSocket implementasyonu burada eklenebilir
    // Şimdilik polling kullanıyoruz
    const interval = setInterval(async () => {
      try {
        const data = await this.getAllSensors();
        callback(data);
      } catch (error) {
        console.error('WebSocket veri alma hatası:', error);
      }
    }, 2000);

    return () => clearInterval(interval);
  }
}

export const arduinoService = new ArduinoService();
