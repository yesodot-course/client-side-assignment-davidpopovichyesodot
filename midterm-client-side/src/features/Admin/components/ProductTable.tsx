import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton } from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import type { Product, Supplier } from '../../../types';

export const ProductTable = ({ products, suppliers, onEdit, onDelete }: { 
  products: Product[], suppliers: Supplier[], onEdit: (p: Product) => void, onDelete: (id: string) => void 
}) => (
  <TableContainer component={Paper}>
    <Table>
      <TableHead><TableRow><TableCell>Name</TableCell><TableCell>Category</TableCell><TableCell>Price</TableCell><TableCell>Supplier</TableCell><TableCell>Stock</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
      <TableBody>
        {products.map(p => (
          <TableRow key={p.id}>
            <TableCell>{p.name}</TableCell><TableCell>{p.category}</TableCell><TableCell>${p.price}</TableCell>
            <TableCell>{suppliers.find(s => s.id === p.supplierId)?.name || 'Unknown'}</TableCell>
            <TableCell>{p.stock}</TableCell>
            <TableCell align="right">
              <IconButton size="small" onClick={() => onEdit(p)}><Edit /></IconButton>
              <IconButton size="small" color="error" onClick={() => onDelete(p.id)}><Delete /></IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);
