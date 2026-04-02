const twilio = require('twilio');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

// Initialize Twilio only if credentials are provided
let client = null;
const isTwilioConfigured = accountSid && authToken && accountSid.startsWith('AC');

if (isTwilioConfigured) {
  try {
    client = twilio(accountSid, authToken);
    console.log('✅ Twilio configured successfully');
  } catch (error) {
    console.warn('⚠️  Twilio configuration failed:', error.message);
  }
} else {
  console.warn('⚠️  Twilio not configured. Using mock OTP service for development.');
}

// In-memory OTP storage (temporary)
const otpStore = new Map();

/**
 * Send OTP to phone number
 * @param {string} phoneNumber - Phone number to send OTP to
 * @param {string} otp - OTP code
 * @returns {Promise<string>} - Message SID or mock ID
 */
const sendOTP = async (phoneNumber, otp) => {
  try {
    // Store OTP with expiry (10 minutes)
    otpStore.set(phoneNumber, {
      code: otp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      attempts: 0,
      createdAt: new Date()
    });

    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📱 OTP SENT`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📞 Phone: ${phoneNumber}`);
    console.log(`🔐 OTP Code: ${otp}`);
    console.log(`⏰ Expires in: 10 minutes`);
    console.log(`⏱️  Time: ${new Date().toLocaleTimeString()}`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

    // If Twilio is configured, send real SMS
    if (isTwilioConfigured && client) {
      try {
        const message = await client.messages.create({
          body: `Your SRR Platform OTP is: ${otp}\n\nValid for 10 minutes. Do not share with anyone.`,
          from: twilioPhone,
          to: phoneNumber
        });

        console.log(`✅ SMS sent via Twilio: ${message.sid}`);
        return message.sid;
      } catch (twilioError) {
        console.error(`❌ Twilio SMS failed:`, twilioError.message);
        console.log(`✅ Using mock OTP (check console above)`);
      }
    }

    return `mock-sid-${Date.now()}`;
  } catch (error) {
    console.error('❌ Send OTP Error:', error.message);
    throw error;
  }
};

/**
 * Verify OTP sent to phone number
 * @param {string} phoneNumber - Phone number
 * @param {string} otp - OTP code to verify
 * @returns {Promise<boolean>} - True if valid, false otherwise
 */
const verifyOTP = async (phoneNumber, otp) => {
  try {
    const storedOTP = otpStore.get(phoneNumber);

    if (!storedOTP) {
      return {
        success: false,
        message: 'No OTP found for this phone number',
        code: 'NO_OTP'
      };
    }

    // Check if OTP expired
    if (new Date() > storedOTP.expiresAt) {
      otpStore.delete(phoneNumber);
      return {
        success: false,
        message: 'OTP has expired',
        code: 'EXPIRED'
      };
    }

    // Check if OTP matches
    if (storedOTP.code !== otp) {
      storedOTP.attempts += 1;

      // Lock after 3 failed attempts
      if (storedOTP.attempts >= 3) {
        otpStore.delete(phoneNumber);
        return {
          success: false,
          message: 'Too many failed attempts. Request a new OTP.',
          code: 'LOCKED'
        };
      }

      return {
        success: false,
        message: `Invalid OTP. ${3 - storedOTP.attempts} attempts remaining.`,
        code: 'INVALID',
        attemptsLeft: 3 - storedOTP.attempts
      };
    }

    // OTP is valid - delete it
    otpStore.delete(phoneNumber);

    return {
      success: true,
      message: 'OTP verified successfully',
      code: 'VALID'
    };
  } catch (error) {
    console.error('❌ Verify OTP Error:', error.message);
    return {
      success: false,
      message: 'Error verifying OTP',
      code: 'ERROR'
    };
  }
};

/**
 * Get OTP from store (for testing/debugging)
 * @param {string} phoneNumber - Phone number
 * @returns {object} - OTP details or null
 */
const getOTP = (phoneNumber) => {
  return otpStore.get(phoneNumber) || null;
};

/**
 * Delete OTP from store (manual cleanup)
 * @param {string} phoneNumber - Phone number
 */
const deleteOTP = (phoneNumber) => {
  otpStore.delete(phoneNumber);
};

/**
 * Clear all expired OTPs
 */
const clearExpiredOTPs = () => {
  let cleared = 0;
  for (let [phone, otp] of otpStore) {
    if (new Date() > otp.expiresAt) {
      otpStore.delete(phone);
      cleared++;
    }
  }
  if (cleared > 0) {
    console.log(`🧹 Cleared ${cleared} expired OTPs`);
  }
};

module.exports = {
  sendOTP,
  verifyOTP,
  getOTP,
  deleteOTP,
  clearExpiredOTPs,
  isTwilioConfigured,
  otpStore
};
