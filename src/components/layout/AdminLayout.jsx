import { Outlet } from 'react-router-dom';
import Sidebar from '../Admin/Sidebar';
import AdminFooter from '../Admin/AdminFooter';

const AdminLayout = () => {
  return (
    <>
      <div className="flex ">
        <Sidebar />
        <div className="flex-1">
          <Outlet />
          <AdminFooter />
        </div>
      </div>
    </>
  );
}; 

export default AdminLayout;

