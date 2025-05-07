import {
    Box,
    Button,
    Container,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
    errorSelector,
    loadingSelector,
    loginUser,
    messageSelector,
    setInitialState,
    successSelector,
} from "../features/authentication/authenticationSlice";
  
  export default function Login() {
    const [formData, setFormData] = useState({
      email: "",
      password: "",
    });
  
    const dispatch = useDispatch();
    const navigate = useNavigate();
  
    const success = useSelector(successSelector);
    const message = useSelector(messageSelector);
    const loading = useSelector(loadingSelector);
    const error = useSelector(errorSelector);
  
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
      dispatch(loginUser(formData));
    };
  
    useEffect(() => {
      if (success) {
        toast.success(message || "Login successful!");
        dispatch(setInitialState());
        setTimeout(() => {
          navigate("/");
        }, 2000);
      } else if (error) {
        toast.error(message || "Something went wrong");
        dispatch(setInitialState());
      }
    }, [success, error, message, dispatch, navigate]);
  
    return (
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 4, mt: 6 }}>
          <Typography variant="h5" align="center" mb={3} color="primary">
            Login to PlantGuard
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              margin="normal"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              name="password"
              margin="normal"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <Box mt={3}>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>
            </Box>
          </form>
        </Paper>
        <ToastContainer position="top-right" autoClose={3000} />
      </Container>
    );
  }
  