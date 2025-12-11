const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Veri saklama için basit in-memory storage
let lastSensorData = {
    sicaklik: null,
    nem: null,
    gaz: null,
    timestamp: null
};

// Ana endpoint - Sensör verilerini al ve sakla
app.get('/veri', (req, res) => {
    try {
        const { sicaklik, nem, gaz } = req.query;
        
        // Veri kontrolü
        if (sicaklik !== undefined || nem !== undefined || gaz !== undefined) {
            // Yeni veri varsa güncelle
            if (sicaklik !== undefined) lastSensorData.sicaklik = parseFloat(sicaklik);
            if (nem !== undefined) lastSensorData.nem = parseFloat(nem);
            if (gaz !== undefined) lastSensorData.gaz = parseFloat(gaz);
            
            lastSensorData.timestamp = new Date().toLocaleString('tr-TR');
            
            console.log('Yeni sensör verisi alındı:', lastSensorData);
        }
        
        res.send('Veri alındı!');
    } catch (error) {
        console.error('Veri alma hatası:', error);
        res.status(500).send('Veri alma hatası!');
    }
});

// Ana sayfa - Sensör verilerini HTML olarak göster
app.get('/', (req, res) => {
    const html = `
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Arduino Sensör Verileri</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            padding: 40px;
            max-width: 600px;
            width: 100%;
        }
        
        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
            font-size: 2.5rem;
            font-weight: 300;
        }
        
        .sensor-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .sensor-card {
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            padding: 25px;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 10px 20px rgba(0,0,0,0.1);
            transition: transform 0.3s ease;
        }
        
        .sensor-card:hover {
            transform: translateY(-5px);
        }
        
        .sensor-value {
            font-size: 2.5rem;
            font-weight: bold;
            margin: 10px 0;
        }
        
        .sensor-label {
            font-size: 1.1rem;
            opacity: 0.9;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        .timestamp {
            text-align: center;
            color: #666;
            font-size: 1.1rem;
            margin-top: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .no-data {
            text-align: center;
            color: #999;
            font-size: 1.2rem;
            font-style: italic;
        }
        
        .refresh-info {
            text-align: center;
            color: #666;
            font-size: 0.9rem;
            margin-top: 20px;
            padding: 15px;
            background: #e9ecef;
            border-radius: 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🌡️ Arduino Sensör Verileri</h1>
        
        <div class="sensor-grid">
            <div class="sensor-card">
                <div class="sensor-label">Sıcaklık</div>
                <div class="sensor-value">${lastSensorData.sicaklik !== null ? lastSensorData.sicaklik + '°C' : '-'}</div>
            </div>
            
            <div class="sensor-card">
                <div class="sensor-label">Nem</div>
                <div class="sensor-value">${lastSensorData.nem !== null ? lastSensorData.nem + '%' : '-'}</div>
            </div>
            
            <div class="sensor-card">
                <div class="sensor-label">Gaz</div>
                <div class="sensor-value">${lastSensorData.gaz !== null ? lastSensorData.gaz + ' ppm' : '-'}</div>
            </div>
        </div>
        
        ${lastSensorData.timestamp ? 
            `<div class="timestamp">📅 Son güncelleme: ${lastSensorData.timestamp}</div>` : 
            `<div class="no-data">Henüz veri alınmadı</div>`
        }
        
        <div class="refresh-info">
            💡 Yeni veri göndermek için: <code>/veri?sicaklik=25&nem=60&gaz=100</code>
        </div>
    </div>
    
    <script>
        // Otomatik sayfa yenileme (her 5 saniyede)
        setInterval(() => {
            location.reload();
        }, 5000);
    </script>
</body>
</html>`;
    
    res.send(html);
});

// Server başlatma
app.listen(PORT, () => {
    console.log(`🚀 Server ${PORT} portunda çalışıyor!`);
    console.log(`📱 Ana sayfa: http://localhost:${PORT}`);
    console.log(`📊 Veri endpoint: http://localhost:${PORT}/veri`);
    console.log(`💡 Örnek kullanım: http://localhost:${PORT}/veri?sicaklik=25&nem=60&gaz=100`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Server kapatılıyor...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n🛑 Server kapatılıyor...');
    process.exit(0);
});













