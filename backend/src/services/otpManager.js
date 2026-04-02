/**
 * Unified OTP Manager Service
 * Handles all OTP generation, storage, sending and verification
 * Works in standalone mode without external dependencies
 */

class OTPManager {
  constructor() {
    this.otpStore = new Map(); // phone -> { code, expiresAt, attempts }
    this.OTP_EXPIRY_TIME = 10 * 60 * 1000; // 10 minutes
    this.MAX_ATTEMPTS = 3;

    // Clear expired OTPs every minute
    setInterval(() => this.clearExpiredOTPs(), 60000);
  }

  /**
   * Generate a random 6-digit OTP
   */
  generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  /**
   * Send OTP to phone number
   */
  async sendOTP(phoneNumber) {
    try {
      // Generate OTP
      const otp = this.generateOTP();

      // Store OTP
      this.otpStore.set(phoneNumber, {
        code: otp,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + this.OTP_EXPIRY_TIME),
        attempts: 0
      });

      // Log to console (for development)
      console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
      console.log(`📱 OTP GENERATED & SENT`);
      console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
      console.log(`📞 Phone: ${phoneNumber}`);
      console.log(`🔐 OTP Code: ${otp}`);
      console.log(`⏰ Valid for: 10 minutes`);
      console.log(`⏱️  Generated at: ${new Date().toLocaleTimeString()}`);
      console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

      return {
        success: true,
        message: `OTP sent to ${phoneNumber}`,
        otp: otp // For testing only
      };
    } catch (error) {
      console.error('❌ Error generating OTP:', error);
      throw error;
    }
  }

  /**
   * Verify OTP sent to phone number
   */
  async verifyOTP(phoneNumber, otp) {
    try {
      const storedData = this.otpStore.get(phoneNumber);

      // Check if OTP exists
      if (!storedData) {
        return {
          success: false,
          message: 'No OTP found for this phone. Request a new one.',
          code: 'NO_OTP'
        };
      }

      // Check if OTP expired
      if (new Date() > storedData.expiresAt) {
        this.otpStore.delete(phoneNumber);
        return {
          success: false,
          message: 'OTP expired. Request a new one.',
          code: 'EXPIRED'
        };
      }

      // Check if max attempts exceeded
      if (storedData.attempts >= this.MAX_ATTEMPTS) {
        this.otpStore.delete(phoneNumber);
        return {
          success: false,
          message: 'Too many failed attempts. Request a new OTP.',
          code: 'LOCKED'
        };
      }

      // Check if OTP matches
      if (storedData.code !== otp.toString()) {
        storedData.attempts += 1;
        return {
          success: false,
          message: `Wrong OTP. ${this.MAX_ATTEMPTS - storedData.attempts} attempts left.`,
          code: 'INVALID',
          attemptsLeft: this.MAX_ATTEMPTS - storedData.attempts
        };
      }

      // OTP is correct - delete it
      this.otpStore.delete(phoneNumber);

      console.log(`✅ OTP verified successfully for ${phoneNumber}\n`);

      return {
        success: true,
        message: 'OTP verified successfully',
        code: 'VERIFIED'
      };
    } catch (error) {
      console.error('❌ Error verifying OTP:', error);
      throw error;
    }
  }

  /**
   * Clear expired OTPs from store
   */
  clearExpiredOTPs() {
    let cleared = 0;
    const now = new Date();

    for (let [phone, data] of this.otpStore) {
      if (now > data.expiresAt) {
        this.otpStore.delete(phone);
        cleared++;
      }
    }

    if (cleared > 0) {
      console.log(`🧹 Cleared ${cleared} expired OTPs`);
    }
  }

  /**
   * Get OTP for testing (returns null in production)
   */
  getOTP(phoneNumber) {
    if (process.env.NODE_ENV === 'development') {
      return this.otpStore.get(phoneNumber)?.code || null;
    }
    return null;
  }
}

// Create singleton instance
const otpManager = new OTPManager();

module.exports = otpManager;
