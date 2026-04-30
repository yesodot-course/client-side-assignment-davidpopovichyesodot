import { toast } from 'react-toastify';
import { useProducts } from '../../../hooks/useProducts';
import { useSuppliers } from '../../../hooks/useSuppliers';

export const useAdminActions = () => {
  const { addProduct, updateProduct, deleteProduct } = useProducts();
  const { addSupplier, updateSupplier, deleteSupplier } = useSuppliers();

  const handleSaveProduct = async (form: any, isEdit: boolean, id?: string) => {
    if (Math.round(form.price * 100) < Math.round(form.supplierPrice * 130)) {
      return toast.error('Selling price must be >= 130% of supplier price');
    }
    try {
      isEdit ? await updateProduct({ id: id!, updates: form }) : await addProduct(form);
      toast.success(`Product ${isEdit ? 'updated' : 'added'}!`);
      return true;
    } catch (e: any) { toast.error(e.message); return false; }
  };

  const handleSaveSupplier = async (name: string, isEdit: boolean, id?: string) => {
    try {
      isEdit ? await updateSupplier({ id: id!, name }) : await addSupplier(name);
      toast.success(`Supplier ${isEdit ? 'updated' : 'added'}!`);
      return true;
    } catch (e: any) { toast.error(e.message); return false; }
  };

  const wrapDelete = (fn: (id: string) => Promise<any>, msg: string) => async (id: string) => {
    try { await fn(id); toast.success(`${msg} deleted!`); }
    catch (e: any) { toast.error(e.message); }
  };

  return { 
    handleSaveProduct, handleSaveSupplier, 
    deleteProduct: wrapDelete(deleteProduct, 'Product'), 
    deleteSupplier: wrapDelete(deleteSupplier, 'Supplier') 
  };
};
