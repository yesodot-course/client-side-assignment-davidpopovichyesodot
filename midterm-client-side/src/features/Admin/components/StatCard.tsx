import { Box, Typography, Card, CardContent, Avatar } from "@mui/material";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    subtitle?: React.ReactNode;
}

export const StatCard = ({ title, value, icon, color, subtitle }: StatCardProps) => (
    <Card sx={{ height: "100%" }}>
        <CardContent>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Avatar sx={{ bgcolor: color, color: "inherit", mr: 2 }}>{icon}</Avatar>
                <Typography variant="h6" color="text.secondary">
                    {title}
                </Typography>
            </Box>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                {value}
            </Typography>
            {subtitle && <Box sx={{ mt: 1 }}>{subtitle}</Box>}
        </CardContent>
    </Card>
);
