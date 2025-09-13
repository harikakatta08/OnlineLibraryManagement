import User from '../models/reg_model.js';

export const addAdmin = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: 'User not found' });
  
        user.role = 'admin';
        await user.save();
  
        res.status(200).json({ message: 'User promoted to admin' });
    } catch (err) {
        console.error('Error promoting user to admin:', err);
        res.status(500).json({ message: 'Internal server error' });
    }
};
import Admin from '../models/reg_model.js'; // adjust path based on your structure

export const getAdminProfile = async (req, res) => {
  try {
    const adminId = req.user.id;
    const admin = await Admin.findById(adminId).select('-password');
    if (!admin) return res.status(404).json({ message: 'Admin not found' });
    res.json(admin);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateAdminProfile = async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const adminId = req.user.id;

    const updated = await Admin.findByIdAndUpdate(
      adminId,
      { name, email, phone },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: 'Admin not found' });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Update failed' });
  }
};
