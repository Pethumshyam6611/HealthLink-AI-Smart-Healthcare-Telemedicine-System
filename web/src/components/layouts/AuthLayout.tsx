import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-600">HealthLink AI</h1>
          <p className="text-gray-600 mt-2">Smart Healthcare & Telemedicine</p>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
