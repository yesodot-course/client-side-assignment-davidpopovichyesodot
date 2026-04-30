import { useState } from 'react';
import type { Product, Supplier } from '../../../types';

export const useAdminState = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [productModal, setProductModal] = useState(false);
  const [supplierModal, setSupplierModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  const [productForm, setProductForm] = useState({
    name: '', price: 0, supplierPrice: 0, stock: 0, category: '', supplierId: '', description: '', image: ''
  });
  const [supplierName, setSupplierName] = useState('');

  const openProductModal = (p: Product | null = null) => {
    setSelectedProduct(p);
    setProductForm(p ? { ...p } : { name: '', price: 0, supplierPrice: 0, stock: 0, category: '', supplierId: '', description: '', image: 'https://via.placeholder.com/150' });
    setProductModal(true);
  };

  const openSupplierModal = (s: Supplier | null = null) => {
    setSelectedSupplier(s);
    setSupplierName(s ? s.name : '');
    setSupplierModal(true);
  };

  return {
    activeTab, setActiveTab,
    productModal, setProductModal,
    supplierModal, setSupplierModal,
    selectedProduct, selectedSupplier,
    productForm, setProductForm,
    supplierName, setSupplierName,
    openProductModal, openSupplierModal
  };
};
