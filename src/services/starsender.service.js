const axios = require('axios');

class StarsenderService {
  constructor() {
    this.apiUrl = process.env.STARSENDER_API_URL;
    this.apiKey = process.env.STARSENDER_API_KEY;
  }

  /**
   * Mengirim pesan WhatsApp melalui Starsender
   * @param {Object} params - Parameter pesan
   * @param {string} params.messageType - Tipe pesan: 'text' atau 'media'
   * @param {string} params.to - Nomor tujuan
   * @param {string} params.body - Isi pesan (optional)
   * @param {string} params.file - URL file untuk media (optional)
   * @param {number} params.delay - Delay dalam detik (optional)
   * @param {number} params.schedule - Schedule dalam unix milis (optional)
   * @returns {Promise<Object>} Response dari Starsender API
   */
  async sendMessage(params) {
    try {
      // Validasi parameter wajib
      if (!params.messageType) {
        throw new Error('messageType is required');
      }
      
      if (!params.to) {
        throw new Error('to (nomor tujuan) is required');
      }

      // Validasi messageType
      if (!['text', 'media'].includes(params.messageType)) {
        throw new Error('messageType must be "text" or "media"');
      }

      // Buat payload
      const payload = {
        messageType: params.messageType,
        to: params.to
      };

      // Tambahkan parameter optional jika ada
      if (params.body) payload.body = params.body;
      if (params.file) payload.file = params.file;

      // Kirim request ke Starsender API
      const response = await axios.post(this.apiUrl, payload, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        }
      });

      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      // Handle error dari axios atau validasi
      if (error.response) {
        // Error dari API Starsender
        return {
          success: false,
          error: error.response.data,
          statusCode: error.response.status
        };
      } else if (error.request) {
        // Request dibuat tapi tidak ada response
        return {
          success: false,
          error: 'Tidak dapat terhubung ke Starsender API',
          message: error.message
        };
      } else {
        // Error lainnya (validasi, dll)
        return {
          success: false,
          error: error.message
        };
      }
    }
  }

  /**
   * Mengirim pesan text
   * @param {string} to - Nomor tujuan
   * @param {string} body - Isi pesan
   * @param {Object} options - Options tambahan (delay, schedule)
   */
  async sendTextMessage(to, body, options = {}) {
    return this.sendMessage({
      messageType: 'text',
      to,
      body,
      ...options
    });
  }

  /**
   * Mengirim pesan media
   * @param {string} to - Nomor tujuan
   * @param {string} file - URL file
   * @param {string} body - Caption (optional)
   * @param {Object} options - Options tambahan (delay, schedule)
   */
  async sendMediaMessage(to, file, body = null, options = {}) {
    return this.sendMessage({
      messageType: 'media',
      to,
      file,
      body,
      ...options
    });
  }
}

module.exports = new StarsenderService();
