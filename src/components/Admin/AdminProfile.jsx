import React, { useState, useEffect } from 'react';
import ChangePassword from './ChangePassword';
import EditProfile from './EditProfile';
import { useAuth } from '../Context/AuthContext';
import api from '../api/axios';
const AdminProfile = () => {


  const [activeTab, setActiveTab] = useState('view');
  const { user, setUser, token } = useAuth();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const activeToken = token;
        if (!activeToken) return;

        const res = await api.get("auth/my-account", {
          headers: {
            Authorization: `Bearer ${activeToken}`,
          },
        });

        const userData = res.data?.responseBody || res.data;
        setUser(userData);

        console.log("API DATA:", userData);
      } catch (err) {
        console.error("Profile fetch failed", err);
      }
    };

    if (token) {
      fetchProfile();
    }
  }, [token]);
  ;

  if (!user || Object.keys(user).length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading profile...
      </div>
    );
  }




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
                src={user.profilePhotoPath || "https://via.placeholder.com/200?text=User"}
                alt="Profile"
                className="w-48 h-48 rounded-full border-10 border-white shadow-2xl object-cover ring-4 ring-white/50"
              />

            </div>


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
            {activeTab === 'view' && (
              <div className="space-y-10">


                <div className="bg-gray-50/70 rounded-2xl p-8 border border-gray-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Personal Information </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    <ProfileRow label="Full Name" value={user.fullName} />
                    <ProfileRow label="Email Address" value={user.email} />
                    <ProfileRow label="Gender" value={user.gender} />
                    <ProfileRow label="Phone Number" value={user.phoneNumber} />
                    <ProfileRow label="Street Address" value={user.address} />
                    <ProfileRow label="City" value={user.city} />
                    <ProfileRow label="District" value={user.district} />
                    <ProfileRow label="Block" value={user.block} />
                    <ProfileRow label="State" value={user.state} />
                    <ProfileRow label="Zip Code" value={user.zipCode} />


                  </div>
                </div>


              </div>
            )}

            {/* Edit Profile */}
            {activeTab === 'edit' && (
              <EditProfile
                profile={user}
                setProfile={setUser}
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
    className={`px-8 py-3 rounded-full font-semibold cursor-pointer text-base transition-all duration-300 ${active
      ? 'bg-red-800 text-white shadow-lg'
      : ' text-gray-600 hover:bg-gray-200'
      }`}
  >
    {label}
  </button>
);



// Single row with label on left, value on right (perfect alignment)
const ProfileRow = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-b border-gray-200 last:border-0">
    <dt className="text-base font-medium text-gray-600 w-48">{label}</dt>
    <dd className="text-base font-semibold text-gray-900 flex-1">{value}</dd>
  </div>
);

export default AdminProfile;