import { Box, Typography, Grid, Paper, Card, CircularProgress } from '@mui/material';
import { Inventory, Warning, AttachMoney, Category, TrendingUp, Star, Leaderboard } from '@mui/icons-material';
import type { Product, Supplier } from '../../types';
import { useAnalyticsData } from './hooks/useAnalyticsData';
import { StatCard } from './components/StatCard';

const AnalyticsSection = ({ products, suppliers }: { products: Product[], suppliers: Supplier[] }) => {
  const data = useAnalyticsData(products, suppliers);
  if (data.isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}><CircularProgress /></Box>;
  return (
    <Box sx={{ mt: 4 }}><Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>Analytics Overview</Typography>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}><StatCard title="Total Products" value={data.totalProducts} icon={<Inventory />} color="#e3f2fd" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}><StatCard title="Low Stock" value={data.lowStock.length} icon={<Warning />} color="#fff3e0" subtitle={data.lowStock.map(p => p.name).join(', ')} /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}><StatCard title="Monthly Revenue" value={`$${data.monthlyRevenue.toFixed(2)}`} icon={<AttachMoney />} color="#e8f5e9" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}><StatCard title="Top Category" value={data.mostProfitableCategory} icon={<Category />} color="#f3e5f5" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><StatCard title="Top Item" value={data.mostProfitableItem} icon={<TrendingUp />} color="#fce4ec" /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><StatCard title="Margin Analysis" value="Margins" icon={<Leaderboard />} color="#e0f2f1" subtitle={<Box><Typography variant="caption" sx={{ display: 'block' }}>High: {data.highestMargin}</Typography><Typography variant="caption" sx={{ display: 'block' }}>Low: {data.lowestMargin}</Typography></Box>} /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><StatCard title="Top Supplier" value={data.mostProfitableSupplier} icon={<Star />} color="#fff9c4" /></Grid>
        <Grid size={{ xs: 12 }}><Paper sx={{ p: 3, mt: 2 }}><Typography variant="h6" gutterBottom>Money Spent per Supplier</Typography><Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
            {data.sortedMoneySpent.map((item, idx) => (<Card key={idx} variant="outlined" sx={{ minWidth: 150, p: 2 }}><Typography variant="subtitle2" color="text.secondary">{item.name}</Typography><Typography variant="h6">${item.amount.toFixed(2)}</Typography></Card>))}</Box></Paper></Grid>
      </Grid></Box>
  );
};
export default AnalyticsSection;
