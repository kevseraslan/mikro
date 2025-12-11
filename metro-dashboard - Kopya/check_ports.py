import serial.tools.list_ports

def list_available_ports():
    """Mevcut seri portları listele"""
    ports = serial.tools.list_ports.comports()
    
    if not ports:
        print("❌ Hiç seri port bulunamadı!")
        print("💡 Arduino'nun USB ile bağlı olduğundan emin olun")
        return
    
    print("🔌 Mevcut Seri Portlar:")
    print("=" * 40)
    
    for port in ports:
        print(f"📍 Port: {port.device}")
        print(f"   Açıklama: {port.description}")
        print(f"   Üretici: {port.manufacturer}")
        print(f"   Ürün ID: {port.product_id}")
        print(f"   Vendor ID: {port.vendor_id}")
        print("-" * 40)

if __name__ == "__main__":
    list_available_ports()













