// import Admin from '../models/reg_model.js'; // Adjust if your admin model is separate

// export const getAdminProfile = async (req, res) => {
//   try {
//     const adminId = req.user.id;
//     const admin = await Admin.findById(adminId).select('-password');
//     if (!admin) return res.status(404).json({ message: 'Admin not found' });
//     res.json(admin);
//   } catch (err) {
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// export const updateAdminProfile = async (req, res) => {
//   try {
//     const { name, email, phone } = req.body;
//     const adminId = req.user.id;

//     const updatedAdmin = await Admin.findByIdAndUpdate(
//       adminId,
//       { name, email, phone,address },
//       { new: true }
//     );

//     if (!updatedAdmin) return res.status(404).json({ message: 'Admin not found' });

//     res.json(updatedAdmin);
//   } catch (err) {
//     res.status(500).json({ message: 'Update failed' });
//   }
// };
// import Admin from '../models/reg_model.js';

// export const getAdminProfile = async (req, res) => {
//   try {
//     const admin = await Admin.findById(req.user.id).select('name email phone address');
//     if (!admin) return res.status(404).json({ message: 'Admin not found' });
//     res.json(admin);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// export const updateAdminProfile = async (req, res) => {
//   try {
//     const { name, email, phone, address } = req.body;
//     const updated = await Admin.findByIdAndUpdate(
//       req.user.id,
//       { name, email, phone},
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ message: 'Admin not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ message: 'Update failed' });
//   }
// };
// import Admin from '../models/reg_model.js';

// export const getAdminProfile = async (req, res) => {
//   try {
//     const admin = await Admin.findById(req.user.id).select('name email phone address');
//     if (!admin) return res.status(404).json({ message: 'Admin not found' });
//     res.json(admin);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// };

// export const updateAdminProfile = async (req, res) => {
//   try {
//     const { name, email, phone, address } = req.body;

//     const updated = await Admin.findByIdAndUpdate(
//       req.user.id,
//       { name, email, phone, address }, // ✅ added address here
//       { new: true }
//     );

//     if (!updated) return res.status(404).json({ message: 'Admin not found' });
//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ message: 'Update failed' });
//   }
// };


import Admin from '../models/reg_model.js';

export const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.user.id).select('name email phone address');
    if (!admin) return res.status(404).json({ message: 'Admin not found' });
    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateAdminProfile = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const updated = await Admin.findByIdAndUpdate(
      req.user.id,
      { name, email, phone, address },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Admin not found' });
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Update failed' });
  }
};

