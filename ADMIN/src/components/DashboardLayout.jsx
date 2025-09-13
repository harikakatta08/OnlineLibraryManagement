

// import React, { useState, useRef, useEffect } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { logout } from '../auth/authSlice';
// import axios from 'axios';
// import logo from '../logo.jpg';


// import {
//   FaChartPie,
//   FaBook,
//   FaPlusCircle,
//   FaUsers,
//   FaUserShield,
//   FaBars,
//   FaTimes,
//   FaUser,
//   FaEdit,
//   FaSignOutAlt,
//   FaChevronDown,
//   FaChevronUp,
// } from 'react-icons/fa';

// const DashboardLayout = ({ children }) => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   const [totalVisitors, setTotalVisitors] = useState(null);
//   const [totalBooks, setTotalBooks] = useState(null);

//   const isDashboard = /^\/dashboard\/?$/.test(location.pathname); // handles both /dashboard and /dashboard/

//   const navItems = [
//     { path: '/dashboard', label: 'Dashboard', icon: <FaChartPie /> },
//     { path: '/dashboard/books', label: 'Manage Books', icon: <FaBook /> },
//     { path: '/dashboard/add-book', label: 'Add Book', icon: <FaPlusCircle /> },
//     { path: '/dashboard/users', label: 'Users', icon: <FaUsers /> },
//     { path: '/dashboard/add-admin', label: 'Add Admin', icon: <FaUserShield /> },
//   ];

//   const handleLogout = () => {
//     dispatch(logout());
//     navigate('/');
//   };

//   const handleNavigate = (path) => {
//     navigate(path);
//     setDropdownOpen(false);
//   };

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setDropdownOpen(false);
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   // Fetch total visitors
//   useEffect(() => {
//     const fetchVisitors = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const response = await axios.get('http://localhost:5000/api/visitors/track-visit', {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Cache-Control': 'no-cache',
//             'Pragma': 'no-cache',
//           },
//         });
//         setTotalVisitors(response.data.totalVisitors);
//         console.log('Visitor response:', response.data);
//       } catch (err) {
//         console.error('Error fetching visitor count:', err);
//       }
//     };
//     fetchVisitors();
//   }, []);

//   // Fetch total books
//   useEffect(() => {
//     const fetchTotalBooks = async () => {
//       try {
//         const token = localStorage.getItem('token');
//         const response = await axios.get('http://localhost:5000/api/book/book-count', {

//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Cache-Control': 'no-cache',
//             'Pragma': 'no-cache',
//           },
//         });
//         setTotalBooks(response.data.totalBooks);
//         console.log('Total books response:', response.data);
//       } catch (err) {
//         console.error('Error fetching total books:', err);
//       }
//     };
//     fetchTotalBooks();
//   }, []);

//   return (
//     <div className="dashboard-layout">
//       <nav className="navbar">
//         <div className="navbar-content">
//           {/* <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//             {mobileMenuOpen ? <FaTimes /> : <FaBars />}
//           </button> */}
// <div className="left-header">
//   <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//     {mobileMenuOpen ? <FaTimes /> : <FaBars />}
//   </button>
//   <Link to="/dashboard">
//         <img src={logo} alt="Logo" className="dashboard-logo" />
//       </Link>
// </div>




//           <div className="profile-wrapper" ref={dropdownRef}>
//             <div className="avatar-dropdown" onClick={() => setDropdownOpen(!dropdownOpen)}>
//               <div className="profile-avatar">A</div>
//               {dropdownOpen ? <FaChevronUp className="chevron" /> : <FaChevronDown className="chevron" />}
//             </div>

//             {dropdownOpen && (
//               <div className="profile-menu">
//                <button onClick={() => handleNavigate('/dashboard')}>
//   <FaUser className="icon" /> Dashboard
// </button>

//                 <button onClick={() => handleNavigate('/dashboard/edit-profile')}>
//                   <FaEdit className="icon" /> Edit Profile
//                 </button>
//                 <hr />
//                 <button onClick={handleLogout}>
//                   <FaSignOutAlt className="icon" /> Logout
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>

//       <div className="dashboard-body">
//         <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
//           {navItems.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
//               onClick={() => setMobileMenuOpen(false)}
//             >
//               {item.icon}
//               <span>{item.label}</span>
//             </Link>
//           ))}
//         </aside>

//         <main className="main-content">
//           {isDashboard && (
//             <div className="analytics">
//               <div className="analytics-box">
//                 <h2>Total Books</h2>
//                 <p>{totalBooks !== null ? totalBooks : 'Loading...'}</p>
//               </div>
//               <div className="analytics-box">
//                 <h2>Total Visitors</h2>
//                <p>{totalVisitors !== null ? totalVisitors : 'Loading...'}</p>
//               </div>
//             </div>
//           )}
//           {children}
//         </main>
//       </div>

//       <style>{`
//         .navbar {
//           background-color: #40494a;
//           padding: 1.5rem 1rem;
//           color: white;
//           position: relative;
//         }


//         .navbar-content {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 0 2rem;
//         }

//         .menu-toggle {
//           background: none;
//           color: white;
//           font-size: 1.5rem;
//           border: none;
//           cursor: pointer;
//         }
// .left-header {
//   display: flex;
//   align-items: center;
//   gap: 1rem;
// }

// .dashboard-logo {
//   height: 40px;
//   width: auto;
//   cursor: pointer;
// }

//         .profile-wrapper {
//           position: absolute;
//           right: 2rem;
//           top: 50%;
//           transform: translateY(-50%);
//         }

//         .avatar-dropdown {
//           display: flex;
//           align-items: center;
//           gap: 0.4rem;
//           cursor: pointer;
//         }

//         .profile-avatar {
//           width: 38px;
//           height: 38px;
//           border-radius: 50%;
//           background-color: #6c757d;
//           color: white;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: bold;
//           font-size: 1.2rem;
//         }

//         .chevron {
//           color: white;
//           font-size: 0.9rem;
//         }

//         .profile-menu {
//           position: absolute;
//           top: 120%;
//           right: 0;
//           width: 200px;
//           background: white;
//           border-radius: 6px;
//           box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
//           z-index: 100;
//           padding: 0.5rem 0;
//         }

//         .profile-menu button {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           width: 100%;
//           background: none;
//           border: none;
//           padding: 0.75rem 1rem;
//           font-size: 0.95rem;
//           color: #333;
//           cursor: pointer;
//         }

//         .profile-menu button:hover {
//           background-color: #f5f5f5;
//         }

//         .profile-menu hr {
//           margin: 0.25rem 0;
//           border: none;
//           border-top: 1px solid #eee;
//         }

//         .dashboard-body {
//           display: flex;
//           min-height: calc(100vh - 80px);
//         }

//         .sidebar {
//           width: 250px;
//           background-color: #f5f5f5;
//           padding: 1rem;
//           border-right: 1px solid #ddd;
//         }

//         .nav-link {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           padding: 0.75rem 1rem;
//           margin-bottom: 0.5rem;
//           border-radius: 6px;
//           text-decoration: none;
//           color: #333;
//           transition: background 0.3s;
//         }

//         .nav-link:hover {
//           background-color: #d3d3d3;
//         }

//         .nav-link.active {
//           background-color: #4b5a5f;
//           color: white;
//           font-weight: 500;
//         }

//         .main-content {
//           flex: 1;
//           padding: 2rem;
//           background-color: #f5f4f2;
//         }

//         .analytics {
//           display: flex;
//           gap: 2rem;
//           margin-bottom: 2rem;
//           flex-wrap: wrap;
//         }

//         .analytics-box {
//           background-color: white;
//           width: 200px;
//           height: 200px;
//           border-radius: 12px;
//           box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
//           text-align: center;
//           padding: 1.5rem;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//         }

//         @media (max-width: 768px) {
//           .dashboard-body {
//             flex-direction: column;
//           }

//           .sidebar {
//             display: none;
//           }

//           .sidebar.open {
//             display: block;
//             width: 100%;
//             border-right: none;
//           }

//           .menu-toggle {
//             display: block;
//           }

//           .main-content {
//             padding: 1rem;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default DashboardLayout;






import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../auth/authSlice';
import axios from 'axios';

import {
  FaChartPie,
  FaBook,
  FaPlusCircle,
  FaUsers,
  FaUserShield,
  FaBars,
  FaTimes,
  FaUser,
  FaEdit,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa';

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [totalVisitors, setTotalVisitors] = useState(null);
  const [totalBooks, setTotalBooks] = useState(null);

  const isDashboard = /^\/dashboard\/?$/.test(location.pathname);

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <FaChartPie /> },
    { path: '/dashboard/books', label: 'Manage Books', icon: <FaBook /> },
    { path: '/dashboard/add-book', label: 'Add Book', icon: <FaPlusCircle /> },
    { path: '/dashboard/users', label: 'Users', icon: <FaUsers /> },
    { path: '/dashboard/add-admin', label: 'Add Admin', icon: <FaUserShield /> },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleNavigate = (path) => {
    navigate(path);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://13.222.77.45:5000/api/visitors/track-visit', {
          headers: {
            Authorization: `Bearer ${token}`,
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
          },
        });
        setTotalVisitors(response.data.totalVisitors);
      } catch (err) {
        console.error('Error fetching visitor count:', err);
      }
    };
    fetchVisitors();
  }, []);

  useEffect(() => {
    const fetchTotalBooks = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://13.222.77.45:5000/api/book/book-count', {
          headers: {
            Authorization: `Bearer ${token}`,
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
          },
        });
        setTotalBooks(response.data.totalBooks);
      } catch (err) {
        console.error('Error fetching total books:', err);
      }
    };
    fetchTotalBooks();
  }, []);

  return (
    <div className="dashboard-layout">
      <nav className="navbar">
        <div className="navbar-content">
          {/* <div className="left-header">
            <Link to="/dashboard">
              <img src="/logo.jpg" alt="Logo" className="dashboard-logo" />
            </Link>
            <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div> */}

<div className="left-header">
  <Link to="/dashboard">
    <img src="/logo.jpg" alt="Logo" className="dashboard-logo" />
  </Link>
  <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
    {mobileMenuOpen ? <FaTimes /> : <FaBars />}
  </button>
</div>




          <div className="profile-wrapper" ref={dropdownRef}>
            <div className="avatar-dropdown" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <div className="profile-avatar">A</div>
              {dropdownOpen ? <FaChevronUp className="chevron" /> : <FaChevronDown className="chevron" />}
            </div>

            {dropdownOpen && (
              <div className="profile-menu">
                <button onClick={() => handleNavigate('/dashboard')}>
                  <FaUser className="icon" /> Dashboard
                </button>
                <button onClick={() => handleNavigate('/dashboard/edit-profile')}>
                  <FaEdit className="icon" /> Edit Profile
                </button>
                <hr />
                <button onClick={handleLogout}>
                  <FaSignOutAlt className="icon" /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="dashboard-body">
        <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </aside>

        <main className="main-content">
          {isDashboard && (
            <div className="analytics">
              <div className="analytics-box">
                <h2>Total Books</h2>
                <p>{totalBooks !== null ? totalBooks : 'Loading...'}</p>
              </div>
              <div className="analytics-box">
                <h2>Total Visitors</h2>
                <p>{totalVisitors !== null ? totalVisitors : 'Loading...'}</p>
              </div>
            </div>
          )}
          {children}
        </main>
      </div>

      <style>{`
        .navbar {
          background-color: #40494a;
          padding: 1.5rem 1rem;
          color: white;
          position: relative;
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .left-header {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .dashboard-logo {
          height: 40px;
          width: auto;
          cursor: pointer;
          border-radius: 6px;
        }

        .menu-toggle {
          background: none;
          color: white;
          font-size: 1.5rem;
          border: none;
          cursor: pointer;
        }

        .profile-wrapper {
          position: absolute;
          right: 2rem;
          top: 50%;
          transform: translateY(-50%);
        }

        .avatar-dropdown {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
        }

        .profile-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: #6c757d;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 1.2rem;
        }

        .chevron {
          color: white;
          font-size: 0.9rem;
        }

        .profile-menu {
          position: absolute;
          top: 120%;
          right: 0;
          width: 200px;
          background: white;
          border-radius: 6px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          z-index: 100;
          padding: 0.5rem 0;
        }

        .profile-menu button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          width: 100%;
          background: none;
          border: none;
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          color: #333;
          cursor: pointer;
        }

        .profile-menu button:hover {
          background-color: #f5f5f5;
        }

        .profile-menu hr {
          margin: 0.25rem 0;
          border: none;
          border-top: 1px solid #eee;
        }

        .dashboard-body {
          display: flex;
          min-height: calc(100vh - 80px);
        }

        .sidebar {
          width: 250px;
          background-color: #f5f5f5;
          padding: 1rem;
          border-right: 1px solid #ddd;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          margin-bottom: 0.5rem;
          border-radius: 6px;
          text-decoration: none;
          color: #333;
          transition: background 0.3s;
        }

        .nav-link:hover {
          background-color: #d3d3d3;
        }

        .nav-link.active {
          background-color: #4b5a5f;
          color: white;
          font-weight: 500;
        }

        .main-content {
          flex: 1;
          padding: 2rem;
          background-color: #f5f4f2;
        }

        .analytics {
          display: flex;
          gap: 2rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .analytics-box {
          background-color: white;
          width: 200px;
          height: 200px;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          text-align: center;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .dashboard-body {
            flex-direction: column;
          }

          .sidebar {
            display: none;
          }

          .sidebar.open {
            display: block;
            width: 100%;
            border-right: none;
          }

          .main-content {
            padding: 1rem;
          }

        }
          .navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 100%;
  padding: 0 1.5rem;

}
  .left-header {
  display: flex;
  align-items: center;
  gap: 1rem;
}


      `}</style>
    </div>
  );
};

export default DashboardLayout;








