// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Login from './pages/Login';
// import Books from './pages/Books';
// import AddBook from './pages/AddBook';
// import EditBook from './pages/EditBook';
// import Users from './pages/Users';
// import AddAdmin from './pages/AddAdmin';
// import DashboardLayout from './components/DashboardLayout';
// import ProtectedRoute from './components/ProtectedRoute';
// import AdminProfile from './pages/AddAdmin';



// const App = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Login />} />
      
//       {/* Protected Dashboard Routes */}
//       <Route path="/dashboard" element={
//         <ProtectedRoute>
//           <DashboardLayout>
//             <Books />
//           </DashboardLayout>
//         </ProtectedRoute>
//       } />
      
//       <Route path="/dashboard/books" element={
//         <ProtectedRoute>
//           <DashboardLayout>
//             <Books />
//           </DashboardLayout>
//         </ProtectedRoute>
//       } />
      
//       <Route path="/dashboard/add-book" element={
//         <ProtectedRoute>
//           <DashboardLayout>
//             <AddBook />
//           </DashboardLayout>
//         </ProtectedRoute>
//       } />

//       <Route path="/dashboard/edit-book/:id" element={
//         <ProtectedRoute>
//           <DashboardLayout>
//             <EditBook />
//           </DashboardLayout>
//         </ProtectedRoute>
//       } />
      
//       <Route path="/dashboard/users" element={
//         <ProtectedRoute>
//           <DashboardLayout>
//             <Users />
//           </DashboardLayout>
//         </ProtectedRoute>
//       } />
      
//       <Route path="/dashboard/add-admin" element={
//         <ProtectedRoute>
//           <DashboardLayout>
//             <AddAdmin />
//           </DashboardLayout>
//         </ProtectedRoute>
//       } />
      

//     </Routes>
//   );
// };

// export default App;





import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Books from './pages/Books';
import AddBook from './pages/AddBook';
import EditBook from './pages/EditBook';
import Users from './pages/Users';
import AddAdmin from './pages/AddAdmin';
import AdminProfile from './pages/AdminProfile'; // ✅ Correct import
import DashboardLayout from './components/DashboardLayout';
import ProtectedRoute from './components/protectedRoute';
import EditProfile from './pages/EditProfile'; // ✅ Correct path
import Dashboard from './pages/Dashboard';


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      
      {/* Protected Dashboard Routes */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/dashboard/books" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Books />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard/add-book" element={
        <ProtectedRoute>
          <DashboardLayout>
            <AddBook />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      <Route path="/dashboard/edit-book/:id" element={
        <ProtectedRoute>
          <DashboardLayout>
            <EditBook />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard/users" element={
        <ProtectedRoute>
          <DashboardLayout>
            <Users />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard/add-admin" element={
        <ProtectedRoute>
          <DashboardLayout>
            <AddAdmin />
          </DashboardLayout>
        </ProtectedRoute>
      } />

      {/* ✅ Admin Profile Route */}
      <Route path="/dashboard/profile" element={
        <ProtectedRoute>
          <DashboardLayout>
            <AdminProfile />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      <Route path="/dashboard/edit-profile" element={
  <ProtectedRoute>
    <DashboardLayout>
      <EditProfile />
    </DashboardLayout>
  </ProtectedRoute>
} />

      
    </Routes>
  );
};

export default App;

