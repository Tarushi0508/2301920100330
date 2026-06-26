import { Link, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import LinkIcon from "@mui/icons-material/Link";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { label: "URL Shortener", path: "/" },
    { label: "Notifications", path: "/notifications" },
    { label: "Statistics", path: "/statistics" },
  ];

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <LinkIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Campus App
        </Typography>
        <Box>
          {navLinks.map((link) => (
            <Button
              key={link.path}
              component={Link}
              to={link.path}
              color="inherit"
              sx={{
                fontWeight: location.pathname === link.path ? 700 : 400,
                textDecoration: location.pathname === link.path ? "underline" : "none",
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}