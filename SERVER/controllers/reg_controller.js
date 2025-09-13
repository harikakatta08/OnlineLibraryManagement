import reg_model from '../models/reg_model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

export const user_reg = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await reg_model.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = new reg_model({ name, email, password: hashedPass });

    await newUser.save(); // Save first

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    transporter.verify((error, success) => {
      if (error) {
        console.log('Email transporter error:', error);
      } else {
        console.log('Email transporter ready');
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: '📚 Welcome to CloudShelf – Your Digital Library Starts Here!',
      text: `Hello ${name},

Welcome to CloudShelf! We're thrilled to have you join our online library platform.

CloudShelf gives you instant access to a wide collection of books, resources, and tools to make your learning or reading journey enjoyable and efficient.

📖 Explore thousands of books  
🔍 Search by title, author, or category  
📥 Borrow, return, and manage your library account anytime

🚀 Get started by logging into your CloudShelf account now.

If you have any questions or need help, feel free to reach out to our support team at support@cloudshelf.com.

Happy reading!  
The CloudShelf Team`
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`Welcome email sent to ${email}`);
    } catch (mailErr) {
      console.error('Failed to send welcome email:', mailErr);
    }

    return res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.log('Registration Error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};



export const user_login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await reg_model.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User is not registered' });
    }

    const is_valid = await bcrypt.compare(password, user.password);
    if (!is_valid) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    const accessToken = jwt.sign(
      { email: user.email, id: user._id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '1h' }
    );

    const userResponse = { ...user._doc };
    delete userResponse.password;

    return res.status(200).json({
      message: 'User logged in successfully',
      user: userResponse,
      accessToken
    });
  } catch (err) {
    console.log('Login Error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// ✅ Get Logged-in User Dashboard Info
export const getUserDashboard = (req, res) => {
  try {
    const { email, id, role } = req.user;
    const userProfile = { email, id, role };
    res.status(200).json({ message: 'User dashboard data', user: userProfile });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// ✅ Get All Users (with optional filters)
export const getAllUsers = async (req, res) => {
  try {
    const { category, bookName } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (bookName) filter.bookName = { $regex: bookName, $options: 'i' };

    const users = await reg_model.find(filter, 'name email role createdAt');
    res.status(200).json({ message: 'All registered users', users });
  } catch (error) {
    console.error('Error fetching all users:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
