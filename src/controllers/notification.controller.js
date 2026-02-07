const starsenderService = require('../services/starsender.service');

/**
 * Controller untuk mengirim notifikasi WhatsApp
 */
class NotificationController {
  /**
   * Kirim notifikasi WhatsApp
   * POST /api/notification/send
   */
  async sendNotification(req, res) {
    try {
      const { messageType, to, body, file, delay, schedule } = req.body;

      // Validasi input
      if (!messageType || !to) {
        return res.status(400).json({
          success: false,
          message: 'messageType dan to wajib diisi'
        });
      }

      // Kirim pesan menggunakan service
      const result = await starsenderService.sendMessage({
        messageType,
        to,
        body,
        file,
        delay,
        schedule
      });

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: 'Notifikasi berhasil dikirim',
          data: result.data
        });
      } else {
        return res.status(result.statusCode || 500).json({
          success: false,
          message: 'Gagal mengirim notifikasi',
          error: result.error
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  /**
   * Kirim pesan text
   * POST /api/notification/send-text
   */
  async sendTextNotification(req, res) {
    try {
      const { to, body, delay, schedule } = req.body;

      if (!to || !body) {
        return res.status(400).json({
          success: false,
          message: 'to dan body wajib diisi'
        });
      }

      const result = await starsenderService.sendTextMessage(to, body, { delay, schedule });

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: 'Notifikasi text berhasil dikirim',
          data: result.data
        });
      } else {
        return res.status(result.statusCode || 500).json({
          success: false,
          message: 'Gagal mengirim notifikasi text',
          error: result.error
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  /**
   * Kirim pesan media
   * POST /api/notification/send-media
   */
  async sendMediaNotification(req, res) {
    try {
      const { to, file, body, delay, schedule } = req.body;

      if (!to || !file) {
        return res.status(400).json({
          success: false,
          message: 'to dan file wajib diisi'
        });
      }

      const result = await starsenderService.sendMediaMessage(to, file, body, { delay, schedule });

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: 'Notifikasi media berhasil dikirim',
          data: result.data
        });
      } else {
        return res.status(result.statusCode || 500).json({
          success: false,
          message: 'Gagal mengirim notifikasi media',
          error: result.error
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }
}

module.exports = new NotificationController();
