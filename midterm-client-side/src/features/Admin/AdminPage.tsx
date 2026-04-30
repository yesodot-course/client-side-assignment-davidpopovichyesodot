import { Typography, Box, Tabs, Tab, Button, Paper } from "@mui/material";
import { Add } from "@mui/icons-material";
import { useProducts } from "../../hooks/useProducts";
import { useSuppliers } from "../../hooks/useSuppliers";
import { useOrders } from "../../hooks/useOrders";
import AnalyticsSection from "./AnalyticsSection";
import { useAdminState } from "./hooks/useAdminState";
import { useAdminActions } from "./hooks/useAdminActions";
import { ProductTable } from "./components/ProductTable";
import { SupplierTable } from "./components/SupplierTable";
import { OrderHistoryTable } from "./components/OrderHistoryTable";
import { ProductDialog } from "./components/ProductDialog";
import { SupplierDialog } from "./components/SupplierDialog";

const AdminPage = () => {
    const { products } = useProducts(); const { suppliers } = useSuppliers(); const { orders } = useOrders();
    const state = useAdminState(); const actions = useAdminActions();
    const onProductSave = async () => (await actions.handleSaveProduct(state.productForm, !!state.selectedProduct, state.selectedProduct?.id)) && state.setProductModal(false);
    const onSupplierSave = async () => (await actions.handleSaveSupplier(state.supplierName, !!state.selectedSupplier, state.selectedSupplier?.id)) && state.setSupplierModal(false);

    return (
        <Box><Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>Admin Dashboard</Typography>
            <Paper sx={{ width: "100%", mb: 3 }}><Tabs value={state.activeTab} onChange={(_, v) => state.setActiveTab(v)} variant="fullWidth">
                    <Tab label="Products" /><Tab label="Suppliers" /><Tab label="Analytics" /><Tab label="Orders" /></Tabs></Paper>
            {state.activeTab === 0 && (<Box><Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}><Typography variant="h6">Manage Products</Typography><Button variant="contained" startIcon={<Add />} onClick={() => state.openProductModal()}>Add Product</Button></Box>
                <ProductTable products={products} suppliers={suppliers} onEdit={state.openProductModal} onDelete={actions.deleteProduct} /></Box>)}
            {state.activeTab === 1 && (<Box><Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}><Typography variant="h6">Manage Suppliers</Typography><Button variant="contained" startIcon={<Add />} onClick={() => state.openSupplierModal()}>Add Supplier</Button></Box>
                <SupplierTable suppliers={suppliers} onEdit={state.openSupplierModal} onDelete={actions.deleteSupplier} /></Box>)}
            {state.activeTab === 2 && <AnalyticsSection products={products} suppliers={suppliers} />}
            {state.activeTab === 3 && <OrderHistoryTable orders={orders} products={products} />}
            <ProductDialog open={state.productModal} onClose={() => state.setProductModal(false)} onSave={onProductSave} form={state.productForm} setForm={state.setProductForm} suppliers={suppliers} isEdit={!!state.selectedProduct} />
            <SupplierDialog open={state.supplierModal} onClose={() => state.setSupplierModal(false)} onSave={onSupplierSave} name={state.supplierName} setName={state.setSupplierName} isEdit={!!state.selectedSupplier} />
        </Box>
    );
};
export default AdminPage;
