# WhatsApp Notification Service

Service notifikasi WhatsApp menggunakan Starsender API.

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` ke `.env`
2. Isi `STARSENDER_API_KEY` dengan API key Starsender Anda

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

### POST /api/notification/send

Mengirim notifikasi WhatsApp.

**Request Body:**
```json
{
  "messageType": "text",
  "to": "6281234567890",
  "body": "Halo, ini pesan test",
  "delay": 0,
  "schedule": null
}
```

**Parameters:**
- `messageType` (required): "text" atau "media"
- `to` (required): Nomor tujuan (bisa diawali 0 atau kode negara)
- `body` (optional): Isi pesan
- `file` (optional): URL file untuk tipe media
- `delay` (optional): Delay pengiriman dalam detik
- `schedule` (optional): Jadwal pengiriman dalam unix milliseconds

**Response:**
```json
{
  "success": true,
  "message": "Notifikasi berhasil dikirim",
  "data": {}
}
```
