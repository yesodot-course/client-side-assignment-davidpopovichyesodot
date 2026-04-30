import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import type { Supplier } from '../../../types';

export const SupplierTable = ({ suppliers, onEdit, onDelete }: { 
  suppliers: Supplier[], onEdit: (s: Supplier) => void, onDelete: (id: string) => void 
}) => (
  <TableContainer component={Paper}>
    <Table>
      <TableHead><TableRow><TableCell>Name</TableCell><TableCell>ID</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
      <TableBody>
        {suppliers.map(s => (
          <TableRow key={s.id}>
            <TableCell>{s.name}</TableCell><TableCell>{s.id}</TableCell>
            <TableCell align="right">
              <IconButton size="small" onClick={() => onEdit(s)}><Edit /></IconButton>
              <IconButton size="small" color="error" onClick={() => onDelete(s.id)}><Delete /></IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);
