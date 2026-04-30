import React from "react";
import { Box, Container } from "@mui/material";
import Navbar from "./Navbar";

interface LayoutProps {
    children: React.ReactNode;
    onSearch?: (query: string) => void;
}

const Layout = ({ children, onSearch }: LayoutProps) => {
    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh", bgcolor: "#f5f5f5" }}>
            <Navbar onSearch={onSearch} />
            <Container component="main" sx={{ flexGrow: 1, py: 4 }}>
                {children}
            </Container>
            <Box
                component="footer"
                sx={{ py: 3, textAlign: "center", bgcolor: "white", borderTop: "1px solid #ddd", mt: "auto" }}
            >
                <Container>&copy; {new Date().getFullYear()} Midterm Client-side Assignment</Container>
            </Box>
        </Box>
    );
};

export default Layout;
