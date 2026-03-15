import { Routes, Route } from 'react-router-dom';
import AddProduct from './pages/AddProduct';
import CustomerDashboard from './pages/CustomerDashboard';
import FarmerDashboard from './pages/FarmerDashboard';
import Home from './pages/Home';
import FarmerLogin from './pages/FarmerLogin';
import CustomerLogin from './pages/CustomerLogin';

function App() {
  return (
      <Routes>
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
        <Route path="/" element={<Home />} />
        <Route path="/farmer-login" element={<FarmerLogin />} />
        <Route path="/customer-login" element={<CustomerLogin />} />
      </Routes>
  );
}

export default App;
