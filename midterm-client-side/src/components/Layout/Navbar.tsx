import { AppBar, Toolbar, Typography, Button, Badge, Box } from "@mui/material";
import { ShoppingCart, Store, AdminPanelSettings } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { SearchField } from "./SearchField";

const Navbar = ({ onSearch }: { onSearch?: (query: string) => void }) => {
    const cartQuantity = useSelector((state: RootState) => state.cart.totalQuantity);
    const navigate = useNavigate();

    return (
        <AppBar position="sticky">
            <Toolbar>
                <Typography
                    variant="h6"
                    noWrap
                    component={Link}
                    to="/"
                    sx={{ textDecoration: "none", color: "inherit", fontWeight: "bold" }}
                >
                    GadgetStore
                </Typography>
                <Box sx={{ flexGrow: 1 }} />
                {onSearch && <SearchField onSearch={onSearch} />}
                <Box sx={{ display: "flex" }}>
                    <Button color="inherit" component={Link} to="/" startIcon={<Store />}>
                        Shop
                    </Button>
                    <Button color="inherit" component={Link} to="/admin" startIcon={<AdminPanelSettings />}>
                        Admin
                    </Button>
                    <Button color="inherit" onClick={() => navigate("/cart")}>
                        <Badge badgeContent={cartQuantity} color="error">
                            <ShoppingCart />
                        </Badge>
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
