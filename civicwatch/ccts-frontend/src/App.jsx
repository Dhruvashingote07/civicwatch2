import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import FileComplaint from './pages/FileComplaint';
import TrackComplaint from './pages/TrackComplaint';
import UploadEvidence from './pages/UploadEvidence';
import DownloadForms from './pages/DownloadForms';
import Departments from './pages/Departments';
import Guidelines from './pages/Guidelines';
import FAQs from './pages/FAQs';
import Help from './pages/Help';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import AdminDashboard from './pages/AdminDashboard';
import Unauthorized from './pages/Unauthorized';
import NotFound from './pages/NotFound';

export default function App(){
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="py-6">
            <Routes>
              <Route path="/" element={<Home/>} />
              <Route element={<ProtectedRoute/>}>
                <Route path="/file-complaint" element={<FileComplaint/>} />
              </Route>
              <Route path="/track-complaint" element={<TrackComplaint/>} />
              <Route path="/upload-evidence" element={<UploadEvidence/>} />
              <Route path="/download-forms" element={<DownloadForms/>} />
              <Route path="/about" element={<About/>} />
              <Route path="/contact" element={<Contact/>} />
              <Route path="/departments" element={<Departments/>} />
              <Route path="/guidelines" element={<Guidelines/>} />
              <Route path="/faqs" element={<FAQs/>} />
              <Route path="/help" element={<Help/>} />
              <Route path="/login" element={<Login/>} />
              <Route path="/signup" element={<SignUp/>} />
              <Route path="/unauthorized" element={<Unauthorized/>} />
              <Route path="/admin/dashboard" element={<AdminDashboard/>} />
              <Route path="*" element={<NotFound/>} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}
