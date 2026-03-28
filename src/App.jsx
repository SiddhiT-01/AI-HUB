import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Hub from './pages/Hub';
import ModelsPage from './pages/ModelsPage';
import ModelDetail from './pages/ModelDetail';
import Datasets from './pages/Datasets';
import DatasetDetail from './pages/DatasetDetail';
import Spaces from './pages/Spaces';
import SpaceDetail from './pages/SpaceDetail';
import Docs from './pages/Docs';
import DocDetail from './pages/DocDetail';
import Pricing from './pages/Pricing';
import Community from './pages/Community';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';

export default function App() {
  const [searchTxt, setSearchTxt] = useState('');

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-300 font-sans">
      <Navbar onSearch={setSearchTxt} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/hub" element={<Hub />} />
        <Route path="/models" element={<ModelsPage searchTxt={searchTxt} />} />
        <Route path="/model/:id" element={<ModelDetail />} />
        <Route path="/datasets" element={<Datasets searchTxt={searchTxt} />} />
        <Route path="/dataset/:id" element={<DatasetDetail />} />
        <Route path="/spaces" element={<Spaces />} />
        <Route path="/space/:id" element={<SpaceDetail />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/doc/view" element={<DocDetail />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/community" element={<Community />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}