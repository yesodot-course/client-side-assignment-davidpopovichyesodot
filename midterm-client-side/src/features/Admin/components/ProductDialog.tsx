import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Box, TextField, Grid, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import type { Supplier } from '../../../types';

export const ProductDialog = ({ open, onClose, onSave, form, setForm, suppliers, isEdit }: { 
  open: boolean, onClose: () => void, onSave: () => void, form: any, setForm: any, suppliers: Supplier[], isEdit: boolean 
}) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
    <DialogTitle>{isEdit ? 'Edit Product' : 'Add New Product'}</DialogTitle>
    <DialogContent><Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
      <TextField label="Name" fullWidth value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <Grid container spacing={2}>
        <Grid size={{ xs: 6 }}><TextField label="Supplier Price" type="number" fullWidth value={form.supplierPrice} onChange={e => setForm({...form, supplierPrice: parseFloat(e.target.value) || 0})} /></Grid>
        <Grid size={{ xs: 6 }}><TextField label="Selling Price" type="number" fullWidth value={form.price} onChange={e => setForm({...form, price: parseFloat(e.target.value) || 0})} helperText=">= 130% of supplier price" /></Grid>
      </Grid>
      <Grid container spacing={2}>
        <Grid size={{ xs: 6 }}><TextField label="Stock" type="number" fullWidth value={form.stock} onChange={e => setForm({...form, stock: parseInt(e.target.value) || 0})} /></Grid>
        <Grid size={{ xs: 6 }}><TextField label="Category" fullWidth value={form.category} onChange={e => setForm({...form, category: e.target.value})} /></Grid>
      </Grid>
      <FormControl fullWidth><InputLabel>Supplier</InputLabel>
        <Select label="Supplier" value={form.supplierId} onChange={e => setForm({...form, supplierId: e.target.value})}>
          {suppliers.map(s => <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>)}
        </Select></FormControl>
      <TextField label="Description" fullWidth multiline rows={2} value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
    </Box></DialogContent>
    <DialogActions><Button onClick={onClose}>Cancel</Button><Button onClick={onSave} variant="contained">Save</Button></DialogActions>
  </Dialog>
);
