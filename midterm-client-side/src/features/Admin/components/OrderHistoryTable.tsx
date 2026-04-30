import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Typography } from '@mui/material';
import type { Order, Product } from '../../../types';

export const OrderHistoryTable = ({ orders, products }: { orders: Order[], products: Product[] }) => (
  <TableContainer component={Paper}>
    <Table>
      <TableHead><TableRow><TableCell>Order ID</TableCell><TableCell>Date</TableCell><TableCell>Items</TableCell><TableCell align="right">Total</TableCell><TableCell>Address</TableCell></TableRow></TableHead>
      <TableBody>
        {orders.map(o => (
          <TableRow key={o.id}>
            <TableCell sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>{o.id}</TableCell>
            <TableCell>{new Date(o.orderDate).toLocaleString()}</TableCell>
            <TableCell><Box>{o.items.map((i, idx) => (<Typography key={idx} variant="caption" sx={{ display: 'block' }}>• {products.find(p => p.id === i.productId)?.name || i.productId} (x{i.quantity})</Typography>))}</Box></TableCell>
            <TableCell align="right">${o.items.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)}</TableCell>
            <TableCell>{o.address}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);
