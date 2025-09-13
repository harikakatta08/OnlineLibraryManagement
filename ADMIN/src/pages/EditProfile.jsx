
// //progresss
// import React, { useState } from 'react';

// const EditProfile = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     address: '',
//     city: '',
//     state: '',
//     zip: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Updated Admin Profile:', formData);
//     // API call logic here
//   };

//   return (
//     <div className="admin-profile-container">
//       <h2>Edit Admin Profile</h2>
//       <form className="profile-form" onSubmit={handleSubmit}>
//         {Object.keys(formData).map((field, index) => (
//           <div className="form-group" key={index}>
//             <label>{field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</label>
//             <input
//               type="text"
//               name={field}
//               value={formData[field]}
//               onChange={handleChange}
//               placeholder={`Enter ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
//             />
//           </div>
//         ))}

//         <div className="button-group">
          
//           <button type="button" className="update-button" onClick={() => console.log("Update clicked")}>Update</button>
//         </div>
//       </form>

//       <style>{`
//         .admin-profile-container {
//           padding: 2rem;
//           background: #f9f9f9;
//         }

//         .profile-form {
//           background: white;
//           padding: 2rem;
//           border-radius: 10px;
//           box-shadow: 0 0 8px rgba(0, 0, 0, 0.05);
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 1.5rem 2rem;
//         }

//         .form-group {
//           display: flex;
//           flex-direction: column;
//         }

//         label {
//           font-weight: 500;
//           margin-bottom: 0.25rem;
//         }

//         input {
//           padding: 0.5rem;
//           border: 1px solid #ccc;
//           border-radius: 6px;
//         }

//         .button-group {
//           grid-column: span 2;
//           display: flex;
//           gap: 1rem;
//           justify-content: flex-end;
//           margin-top: 1rem;
//         }

//         .save-button,
//         .update-button {
//           padding: 0.4rem 1rem;
//           font-size: 0.9rem;
//           border-radius: 5px;
//           font-weight: 500;
//           border: none;
//           cursor: pointer;
//           transition: background-color 0.3s ease;
//         }

//         .save-button {
//           background-color: #007bff;
//           color: white;
//         }

//         .save-button:hover {
//           background-color: #0056b3;
//         }

//         .update-button {
//           background-color: #28a745;
//           color: white;
//         }

//         .update-button:hover {
//           background-color: #1e7e34;
//         }

//         @media (max-width: 768px) {
//           .profile-form {
//             grid-template-columns: 1fr;
//           }

//           .button-group {
//             justify-content: center;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default EditProfile;










// import React, { useState } from 'react';
// import { FaPencilAlt } from 'react-icons/fa'; // Pencil icon
// import axios from 'axios';

// const EditProfile = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     address: '',
//     city: '',
//     state: '',
//     zip: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.put('http://localhost:5000/api/admin/profile', formData); // Update this URL as needed
//       alert('Profile updated successfully!');
//       console.log('Updated Admin Profile:', response.data);
//     } catch (error) {
//       console.error('Update failed:', error);
//       alert('Failed to update profile');
//     }
//   };

//   return (
//     <div className="admin-profile-container">
//       <h2 style={{ display: 'flex', alignItems: 'center', color: '#000' }}>
//         <FaPencilAlt style={{ marginRight: '0.5rem', color: 'black' }} />
//         Edit Profile
//       </h2>

//       <form className="profile-form" onSubmit={handleSubmit}>
//         {Object.keys(formData).map((field, index) => (
//           <div className="form-group" key={index}>
//             <label>{field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</label>
//             <input
//               type="text"
//               name={field}
//               value={formData[field]}
//               onChange={handleChange}
//               placeholder={`Enter ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
//             />
//           </div>
//         ))}

//         <div className="button-group">
//           <button type="submit" className="update-button">Update</button>
//         </div>
//       </form>

//       <style>{`
//         .admin-profile-container {
//           padding: 2rem;
//           background: #f9f9f9;
//         }

//         .profile-form {
//           background: white;
//           padding: 2rem;
//           border-radius: 10px;
//           box-shadow: 0 0 8px rgba(0, 0, 0, 0.05);
//           display: grid;
//           grid-template-columns: repeat(2, 1fr);
//           gap: 1.5rem 2rem;
//         }

//         .form-group {
//           display: flex;
//           flex-direction: column;
//         }

//         label {
//           font-weight: 500;
//           margin-bottom: 0.25rem;
//         }

//         input {
//           padding: 0.5rem;
//           border: 1px solid #ccc;
//           border-radius: 6px;
//         }

//         .button-group {
//           grid-column: span 2;
//           display: flex;
//           gap: 1rem;
//           justify-content: flex-end;
//           margin-top: 1rem;
//         }

//         .update-button {
//           background-color: #28a745;
//           color: white;
//           padding: 0.4rem 1rem;
//           font-size: 0.9rem;
//           border-radius: 5px;
//           font-weight: 500;
//           border: none;
//           cursor: pointer;
//           transition: background-color 0.3s ease;
//         }

//         .update-button:hover {
//           background-color: #1e7e34;
//         }

//         @media (max-width: 768px) {
//           .profile-form {
//             grid-template-columns: 1fr;
//           }

//           .button-group {
//             justify-content: center;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default EditProfile;
















import React, { useState, useEffect } from 'react';
import axios from '../api/axios';

const EditProfile = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    axios.get('/admin/profile')
      .then((res) => setFormData(res.data))
      .catch((err) => {
        console.error("Failed to load profile:", err);
        alert("Failed to load profile. Please login again.");
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put('/admin/profile', formData)
      .then(() => alert("Profile updated successfully!"))
      .catch(() => alert("Update failed."));
  };

  return (
    <div className="admin-profile-container">
      <h2>Edit Admin Profile</h2>
      <form className="profile-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Address</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} />
        </div>
        <div className="button-group">
          <button type="submit" className="update-button">Update</button>
        </div>
      </form>

      <style>{`
        .admin-profile-container {
          padding: 2rem;
          background: #f9f9f9;
        }

        .profile-form {
          background: white;
          padding: 2rem;
          border-radius: 10px;
          box-shadow: 0 0 8px rgba(0, 0, 0, 0.05);
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem 2rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        label {
          font-weight: 500;
          margin-bottom: 0.25rem;
        }

        input {
          padding: 0.5rem;
          border: 1px solid #ccc;
          border-radius: 6px;
        }

        .button-group {
          grid-column: span 2;
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 1rem;
        }

        .update-button {
          background-color: #28a745;
          color: white;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          border-radius: 5px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .update-button:hover {
          background-color: #1e7e34;
        }

        @media (max-width: 768px) {
          .profile-form {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default EditProfile;
