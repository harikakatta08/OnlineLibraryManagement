import reg_data from '../models/reg_model.js';
import bcrypt from 'bcrypt';
import nodemailer from 'nodemailer';

const generateOTP = () => Math.floor(1000 + Math.random() * 9000).toString();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOtp = async (req, res) => {
  const { email } = req.body;
  const otp = generateOTP();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

  try {
    const user = await reg_data.findOne({ email });

    if (!user) return res.status(404).json({ error: 'Email not found' });

    user.otp = otp;
    user.otpExpiry = otpExpiry;
    await user.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP code is: ${otp}`,
    });

    res.status(200).json({ message: 'OTP sent successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send OTP.' });
  }
};

export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await reg_data.findOne({ email });

    if (!user || user.otp !== otp || user.otpExpiry < new Date()) {
      return res.status(400).json({ error: 'Invalid or expired OTP.' });
    }

    res.status(200).json({ message: 'OTP verified.' });
  } catch (err) {
    res.status(500).json({ error: 'OTP verification failed.' });
  }
};

export const resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await reg_data.findOneAndUpdate(
      { email },
      {
        password: hashedPassword,
        otp: null,
        otpExpiry: null,
      }
    );

    res.status(200).json({ message: 'Password reset successful.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reset password.' });
  }
};
