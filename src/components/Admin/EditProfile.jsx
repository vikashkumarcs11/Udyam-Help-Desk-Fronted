import React, { useEffect, useState } from 'react';

import { useNavigate } from 'react-router-dom'; 

const EditProfile = () => {
 

    return (
        <form  className="space-y-6 animate-fadeIn bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <img
                    
                    className="h-20 w-20 rounded-full object-cover border-2 border-indigo-500 shadow"
                    alt="profile"
                />
                
            </div>
           
        </form>
    );
};



export default EditProfile;