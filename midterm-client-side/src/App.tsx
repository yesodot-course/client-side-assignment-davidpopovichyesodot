import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './features/Home/HomePage';
import ProductDetailsPage from './features/ProductDetails/ProductDetailsPage';
import CartPage from './features/Cart/CartPage';
import AdminPage from './features/Admin/AdminPage';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Router>
      <Layout onSearch={setSearchQuery}>
        <Routes>
          <Route path="/" element={<HomePage searchQuery={searchQuery} />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
