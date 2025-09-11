import React from 'react';
import Sidebar from '../components/Sidebar';
import InfoProfile from '../components/InfoProfile';

const Profile: React.FC = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-[280px] bg-gradient-to-br from-purple-50 to-indigo-50">
        <InfoProfile />
      </div>
    </div>
  );
};

export default Profile;
