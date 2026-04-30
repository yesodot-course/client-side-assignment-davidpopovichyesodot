import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';

export const SupplierDialog = ({ open, onClose, onSave, name, setName, isEdit }: { 
  open: boolean, onClose: () => void, onSave: () => void, name: string, setName: (n: string) => void, isEdit: boolean 
}) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
    <DialogTitle>{isEdit ? 'Edit Supplier' : 'Add New Supplier'}</DialogTitle>
    <DialogContent sx={{ pt: 1 }}>
      <TextField label="Supplier Name" fullWidth value={name} onChange={e => setName(e.target.value)} autoFocus />
    </DialogContent>
    <DialogActions><Button onClick={onClose}>Cancel</Button><Button onClick={onSave} variant="contained">Save</Button></DialogActions>
  </Dialog>
);
