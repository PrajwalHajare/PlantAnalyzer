import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { tokenSelector,logout } from '../features/authentication/authenticationSlice';
import {useDispatch} from 'react-redux'
const Navbar = () => {
  const token = useSelector(tokenSelector);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch()

  const handleLogout =async ()=>{
    localStorage.clear()
    dispatch(logout())
    navigate('/login')
  }

  useEffect(() => {
    setIsAuthenticated(!!token); 
  }, [token]);

  const handleDetect = () => navigate('/detect-disease');
  const handleHistory = () => navigate('/history');
  const handleExpert = ()=>navigate('/chatexpert')

  return (
    <AppBar position="static" color="primary">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            noWrap
            variant="h6"
            component={Link}
            to="/"
            sx={{
              mr: 2,
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.1rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            PlantGuard
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
            {isAuthenticated ? (
              <>
                <Button
                  variant="contained"
                  onClick={handleDetect}
                  sx={{ bgcolor: 'white', color: 'black', '&:hover': { bgcolor: '#f0f0f0' } }}
                >
                  Detect
                </Button>
                <Button
                  variant="contained"
                  onClick={handleHistory}
                  sx={{ bgcolor: 'white', color: 'black', '&:hover': { bgcolor: '#f0f0f0' } }}
                >
                  History
                </Button>
                <Button
                  variant="contained"
                  onClick={handleExpert}
                  sx={{ bgcolor: 'white', color: 'black', '&:hover': { bgcolor: '#f0f0f0' } }}
                >
                  Chat with Expert
                </Button>
                <Button
                  variant="contained"
                  onClick={handleLogout}
                  sx={{ bgcolor: 'white', color: 'black', '&:hover': { bgcolor: '#f0f0f0' } }}
                >
                 Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  variant="contained"
                  sx={{ bgcolor: 'white', color: 'black', '&:hover': { bgcolor: '#f0f0f0' } }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/signup"
                  variant="contained"
                  sx={{ bgcolor: 'white', color: 'black', '&:hover': { bgcolor: '#f0f0f0' } }}
                >
                  Signup
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
