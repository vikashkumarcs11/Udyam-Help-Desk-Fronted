import React, { useState } from 'react';
import ChangePassword from './ChangePassword';
import EditProfile from './EditProfile';

const AdminProfile = () => {
  const initialProfile = {
    fullName: 'Vikash',
    email: 'vikash@example.com',
    gender: 'Male',
    phoneNumber: '+91 98765 43210',
    state: 'Maharashtra',
    city: 'Panvel',
    district: 'Raigad',
    block: 'Panvel',
    address: '123 Main Street, Near Railway Station',
    zipCode: '410206',
  };

  const [profile, setProfile] = useState(initialProfile);
  const [activeTab, setActiveTab] = useState('view');

  // Helper to switch back to view after edit save (pass this to EditProfile if needed)
  const handleSave = (updatedProfile) => {
    setProfile(updatedProfile);
    setActiveTab('view');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 mb-20 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          {/* Modern Header with subtle wave feel */}
          <div className="relative h-56 bg-gradient-to-r from-blue-900 via-blue-900 to-red-600">
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          {/* Avatar + Name Section */}
          <div className="relative px-10 -mt-20 flex flex-col md:flex-row items-center md:items-end gap-8 pb-10">
            <div className="relative">
              <img
                src="https://via.placeholder.com/200/4B5563/FFFFFF?text=V"
                alt="Profile"
                className="w-48 h-48 rounded-full border-10 border-white shadow-2xl object-cover ring-4 ring-white/50"
              />
              {/* <div className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                <span className="text-white text-2xl">✓</span>
              </div> */}
            </div>

            {/* <div className="text-center md:text-left">
              <h1 className="text-4xl font-extrabold text-gray-900">{profile.fullName}</h1>
              <p className="text-xl text-gray-600 mt-1">{profile.email}</p>
              <p className="text-lg text-gray-500 mt-2 flex items-center justify-center md:justify-start gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {profile.city}, {profile.state}, India
              </p>
            </div> */}
          </div>

          {/* Tabs - Pill style for modern look */}
          <div className="border-b border-gray-200">
            <nav className="flex justify-center md:justify-start gap-2 px-10">
              <TabPill label="View Profile" active={activeTab === 'view'} onClick={() => setActiveTab('view')} />
              <TabPill label="Edit Profile" active={activeTab === 'edit'} onClick={() => setActiveTab('edit')} />
              <TabPill label="Change Password" active={activeTab === 'password'} onClick={() => setActiveTab('password')} />
            </nav>
          </div>

          {/* Content */}
          <div className="p-10">

            {/* View Profile - Clean aligned grid (professional dashboard style) */}
            {activeTab === 'view' && (
              <div className="space-y-10">
                <Section title="Personal Information">
                  <ProfileGrid>
                    <ProfileRow label="Full Name" value={profile.fullName} />
                    <ProfileRow label="Email Address" value={profile.email} />
                    <ProfileRow label="Gender" value={profile.gender || '—'} />
                    <ProfileRow label="Phone Number" value={profile.phoneNumber || '—'} />                  
                    <ProfileRow label="Street Address" value={profile.address || '—'} />
                    <ProfileRow label="City" value={profile.city} />
                    <ProfileRow label="District" value={profile.district} />
                    <ProfileRow label="Block" value={profile.block} />
                    <ProfileRow label="State" value={profile.state} />
                    <ProfileRow label="Zip Code" value={profile.zipCode || '—'} />
                  </ProfileGrid>
                </Section>

                
              </div>
            )}

            {/* Edit Profile */}
            {activeTab === 'edit' && (
              <EditProfile
                profile={profile}
                setProfile={setProfile}
                onSave={handleSave} // Optional: if your EditProfile supports onSave callback
                onCancel={() => setActiveTab('view')}
              />
            )}

            {/* Change Password */}
            {activeTab === 'password' && <ChangePassword />}

          </div>
        </div>
      </div>
    </div>
  );
};

// Pill-style tabs (more modern than underline)
const TabPill = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-8 py-3 rounded-full font-semibold cursor-pointer text-base transition-all duration-300 ${
      active
        ? 'bg-red-800 text-white shadow-lg'
        : ' text-gray-600 hover:bg-gray-200'
    }`}
  >
    {label}
  </button>
);

// Section wrapper
const Section = ({ title, children }) => (
  <div className="bg-gray-50/70 rounded-2xl p-8 border border-gray-200">
    <h3 className="text-2xl font-bold text-gray-900 mb-6">{title}</h3>
    {children}
  </div>
);

// Grid for aligned labels/values
const ProfileGrid = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {children}
  </div>
);

// Single row with label on left, value on right (perfect alignment)
const ProfileRow = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-gray-200 last:border-0">
    <dt className="text-base font-medium text-gray-600 w-48">{label}</dt>
    <dd className="text-base font-semibold text-gray-900 flex-1">{value}</dd>
  </div>
);

export default AdminProfile;