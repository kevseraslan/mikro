// ThingSpeak API service for fetching real-time sensor data
export interface ThingSpeakData {
  channel: {
    id: number;
    name: string;
    description: string;
    latitude: string;
    longitude: string;
    field1: string;
    field2: string;
    field3: string;
    created_at: string;
    updated_at: string;
    last_entry_id: number;
  };
  feeds: Array<{
    created_at: string;
    entry_id: number;
    field1?: string;
    field2?: string;
    field3?: string;
  }>;
}

export interface SensorData {
  co2: number;
  temperature: number;
  humidity: number;
  timestamp: string;
}

export interface FanData {
  speed: number;
  status: 'on' | 'off';
  timestamp: string;
}

class ThingSpeakService {
  private readonly API_KEY = 'C91L3J9C9EHLF0YR';
  public readonly METRO_CHANNEL_ID = '3063111';
  public readonly FILTERING_CHANNEL_ID = '3062490';
  public readonly REACTOR_CHANNEL_ID = '3064196';

  async getMetroFloorData(): Promise<SensorData> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.METRO_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      return {
        co2: latestFeed.field3 ? parseFloat(latestFeed.field3) : 0,
        temperature: latestFeed.field1 ? parseFloat(latestFeed.field1) : 0,
        humidity: latestFeed.field2 ? parseFloat(latestFeed.field2) : 0,
        timestamp: latestFeed.created_at
      };
    } catch (error) {
      console.error('Error fetching metro floor data:', error);
      // Return fallback data
      return {
        co2: 485,
        temperature: 22.5,
        humidity: 65.0,
        timestamp: new Date().toISOString()
      };
    }
  }

  async getCurrentMetroCO2(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.METRO_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // CO2 verisi field3'te (Chart 3)
      return latestFeed.field3 ? parseFloat(latestFeed.field3) : 485;
    } catch (error) {
      console.error('Error fetching current metro CO2:', error);
      return 485; // Fallback value
    }
  }

  async getCurrentFilteringTemperature(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.FILTERING_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Sıcaklık verisi field1'de (Chart 1)
      return latestFeed.field1 ? parseFloat(latestFeed.field1) : 30.7;
    } catch (error) {
      console.error('Error fetching current filtering temperature:', error);
      return 30.7; // Fallback value
    }
  }

  async getCurrentFilteringHumidity(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.FILTERING_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Nem verisi field2'de (Chart 2)
      return latestFeed.field2 ? parseFloat(latestFeed.field2) : 25.0;
    } catch (error) {
      console.error('Error fetching current filtering humidity:', error);
      return 25.0; // Fallback value
    }
  }

  async getVentilationStatus(): Promise<{status: 'on' | 'off', value: number}> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.FILTERING_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Havalandırma verisi field5'te (Chart 5)
      const ventilationValue = latestFeed.field5 ? parseFloat(latestFeed.field5) : 0;
      
      return {
        status: ventilationValue > 150 ? 'on' : 'off',
        value: ventilationValue
      };
    } catch (error) {
      console.error('Error fetching ventilation status:', error);
      return {
        status: 'off',
        value: 0
      };
    }
  }

  async getFilteringFloorData(): Promise<SensorData> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.FILTERING_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      return {
        co2: latestFeed.field3 ? parseFloat(latestFeed.field3) : 0,
        temperature: latestFeed.field1 ? parseFloat(latestFeed.field1) : 0,
        humidity: latestFeed.field2 ? parseFloat(latestFeed.field2) : 0,
        timestamp: latestFeed.created_at
      };
    } catch (error) {
      console.error('Error fetching filtering floor data:', error);
      // Return fallback data
      return {
        co2: 520,
        temperature: 25.8,
        humidity: 72.3,
        timestamp: new Date().toISOString()
      };
    }
  }

  async getCurrentFilteringCO2(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.FILTERING_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // CO2 verisi field3'te (Chart 3)
      return latestFeed.field3 ? parseFloat(latestFeed.field3) : 520;
    } catch (error) {
      console.error('Error fetching current filtering CO2:', error);
      return 520; // Fallback value
    }
  }

  async getCurrentMetroHumidity(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.METRO_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Nem verisi field2'te (Chart 2)
      return latestFeed.field2 ? parseFloat(latestFeed.field2) : 65.0;
    } catch (error) {
      console.error('Error fetching current metro humidity:', error);
      return 65.0; // Fallback value
    }
  }

  async getCurrentMetroTemperature(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.METRO_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Sıcaklık verisi field1'de (Chart 1)
      return latestFeed.field1 ? parseFloat(latestFeed.field1) : 30.5;
    } catch (error) {
      console.error('Error fetching current metro temperature:', error);
      return 30.5; // Fallback value
    }
  }

  async getFanData(): Promise<FanData> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.METRO_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Fan hızı verisi field4'te (Chart 4'ten geliyor)
      const fanSpeed = latestFeed.field4 ? parseFloat(latestFeed.field4) : 0;
      
      return {
        speed: Math.min(Math.max(fanSpeed, 0), 100), // 0-100 arasında sınırla
        status: fanSpeed > 0 ? 'on' : 'off',
        timestamp: latestFeed.created_at
      };
    } catch (error) {
      console.error('Error fetching fan data:', error);
      // Return fallback data
      return {
        speed: 75,
        status: 'on',
        timestamp: new Date().toISOString()
      };
    }
  }

  async getMetroCO2Analysis(): Promise<{min: number, avg: number, max: number}> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.METRO_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=60`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      
      // CO2 verilerini field3'ten al (Chart 3)
      const co2Values = data.feeds
        .map(feed => feed.field3 ? parseFloat(feed.field3) : 0)
        .filter(value => value > 0); // Geçerli değerleri filtrele
      
      if (co2Values.length === 0) {
        throw new Error('No valid CO2 data found');
      }
      
      const min = Math.min(...co2Values);
      const max = Math.max(...co2Values);
      const avg = co2Values.reduce((sum, value) => sum + value, 0) / co2Values.length;
      
      return {
        min: Math.round(min * 100) / 100, // 2 decimal places
        avg: Math.round(avg),
        max: Math.round(max * 100) / 100 // 2 decimal places
      };
    } catch (error) {
      console.error('Error fetching metro CO2 analysis:', error);
      // Return fallback data
      return {
        min: 434.08,
        avg: 513,
        max: 575.43
      };
    }
  }

  async getCurrentReactorTemperature(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.REACTOR_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Reaktör sıcaklık verisi field1'de (Chart 1)
      return latestFeed.field1 ? parseFloat(latestFeed.field1) : 25.5;
    } catch (error) {
      console.error('Error fetching current reactor temperature:', error);
      return 25.5; // Fallback value
    }
  }

  async getCurrentReactorHumidity(): Promise<number> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${this.REACTOR_CHANNEL_ID}/feeds.json?api_key=${this.API_KEY}&results=1`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      const latestFeed = data.feeds[0];
      
      // Reaktör nem verisi field2'de (Chart 2)
      return latestFeed.field2 ? parseFloat(latestFeed.field2) : 65.0;
    } catch (error) {
      console.error('Error fetching current reactor humidity:', error);
      return 65.0; // Fallback value
    }
  }

  async getHistoricalData(channelId: string, results: number = 24, field: string = 'field3'): Promise<Array<{timestamp: string, value: number}>> {
    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${this.API_KEY}&results=${results}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ThingSpeakData = await response.json();
      
      if (data.feeds && data.feeds.length > 0) {
        return data.feeds.map(feed => ({
          timestamp: feed.created_at,
          value: feed[field as keyof typeof feed] ? parseFloat(feed[field as keyof typeof feed] as string) : 0
        })).reverse(); // Reverse to get chronological order
      } else {
        // Eğer veri yoksa, son değeri kullanarak fallback data oluştur
        const currentValue = field === 'field3' ? await this.getCurrentMetroCO2() : 
                           field === 'field1' ? await this.getCurrentMetroTemperature() :
                           field === 'field2' ? await this.getCurrentMetroHumidity() : 450;
        return Array.from({ length: results }, (_, i) => ({
          timestamp: new Date(Date.now() - (results - 1 - i) * 60 * 60 * 1000).toISOString(),
          value: currentValue + (Math.random() - 0.5) * 20 // Mevcut değer etrafında küçük varyasyonlar
        }));
      }
    } catch (error) {
      console.error('Error fetching historical data:', error);
      // Return fallback data with current value
      const currentValue = field === 'field3' ? await this.getCurrentMetroCO2() : 
                         field === 'field1' ? await this.getCurrentMetroTemperature() :
                         field === 'field2' ? await this.getCurrentMetroHumidity() : 450;
      return Array.from({ length: results }, (_, i) => ({
        timestamp: new Date(Date.now() - (results - 1 - i) * 60 * 60 * 1000).toISOString(),
        value: currentValue + (Math.random() - 0.5) * 20
      }));
    }
  }
}

export const thingSpeakService = new ThingSpeakService();
