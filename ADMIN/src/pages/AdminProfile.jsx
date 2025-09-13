
// //new progress
// import React, { useState } from 'react';

// const AdminProfile = () => {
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
//     console.log('Submitted Data:', formData);
//     // You can add your API call here
//   };

//   return (
//     <div className="admin-profile-container">
//       <h2>Admin Profile</h2>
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
//         <div className="button-wrapper">
//           <button type="submit" className="save-button">Save</button>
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

//         .button-wrapper {
//           grid-column: span 2;
//           display: flex;
//           justify-content: flex-end;
//         }

//         .save-button {
//           padding: 0.35rem 0.9rem;
//           font-size: 0.85rem;
//           border-radius: 4px;
//           font-weight: 500;
//           border: none;
//           background-color: #007bff;
//           color: white;
//           cursor: pointer;
//           transition: background-color 0.3s ease;
//         }

//         .save-button:hover {
//           background-color: #0056b3;
//         }

//         @media (max-width: 768px) {
//           .profile-form {
//             grid-template-columns: 1fr;
//           }

//           .button-wrapper {
//             justify-content: center;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AdminProfile;















// import React, { useState, useEffect } from 'react';

// const AdminProfile = () => {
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

//   // Load user data from localStorage (or API) on mount
//   useEffect(() => {
//     const storedData = JSON.parse(localStorage.getItem('adminProfile'));
//     if (storedData) {
//       setFormData(storedData);
//     }
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     localStorage.setItem('adminProfile', JSON.stringify(formData)); // Save to localStorage
//     console.log('Saved Data:', formData);
//     alert("Profile updated successfully!");
//   };

//   return (
//     <div className="admin-profile-container">
//       <h2>Admin Profile</h2>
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
//         <div className="button-wrapper">
//           <button type="submit" className="save-button">Save</button>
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

//         .button-wrapper {
//           grid-column: span 2;
//           display: flex;
//           justify-content: flex-end;
//         }

//         .save-button {
//           padding: 0.35rem 0.9rem;
//           font-size: 0.85rem;
//           border-radius: 4px;
//           font-weight: 500;
//           border: none;
//           background-color: #007bff;
//           color: white;
//           cursor: pointer;
//           transition: background-color 0.3s ease;
//         }

//         .save-button:hover {
//           background-color: #0056b3;
//         }

//         @media (max-width: 768px) {
//           .profile-form {
//             grid-template-columns: 1fr;
//           }

//           .button-wrapper {
//             justify-content: center;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AdminProfile;


import React, { useState, useEffect } from 'react';

const AdminProfile = () => {
  const [registeredData, setRegisteredData] = useState({});
  const [formData, setFormData] = useState({
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  });

  // Load both registered data and editable data
  useEffect(() => {
    const reg = JSON.parse(localStorage.getItem('registeredUser'));
    const editable = JSON.parse(localStorage.getItem('adminEditableProfile'));
    if (reg) setRegisteredData(reg);
    if (editable) setFormData(editable);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('adminEditableProfile', JSON.stringify(formData));
    alert('Profile updated!');
  };

  return (
    <div className="admin-profile-container">
      <h2>Admin Profile</h2>
      <form className="profile-form" onSubmit={handleSubmit}>
        {/* Show registration info */}
        {Object.entries(registeredData).map(([key, value]) => (
          <div className="form-group" key={key}>
            <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
            <div className="read-only-field">{value}</div>
          </div>
        ))}

        {/* Editable fields */}
        {Object.entries(formData).map(([key, value]) => (
          <div className="form-group" key={key}>
            <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
            <input
              type="text"
              name={key}
              value={value}
              onChange={handleChange}
              placeholder={`Enter ${key}`}
            />
          </div>
        ))}

        <div className="button-wrapper">
          <button type="submit" className="save-button">Save</button>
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

        .read-only-field {
          padding: 0.5rem;
          background: #e9ecef;
          border-radius: 6px;
          color: #495057;
        }

        .button-wrapper {
          grid-column: span 2;
          display: flex;
          justify-content: flex-end;
        }

        .save-button {
          padding: 0.35rem 0.9rem;
          font-size: 0.85rem;
          border-radius: 4px;
          font-weight: 500;
          border: none;
          background-color: #007bff;
          color: white;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        .save-button:hover {
          background-color: #0056b3;
        }

        @media (max-width: 768px) {
          .profile-form {
            grid-template-columns: 1fr;
          }

          .button-wrapper {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminProfile;





