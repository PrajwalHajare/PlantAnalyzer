import {
  Box,
  Button,
  Container,
  MenuItem,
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
  messageSelector,
  registerUser,
  setInitialState,
  successSelector,
} from "../features/authentication/authenticationSlice";

const states = ["Maharashtra", "Punjab", "Karnataka", "Rajasthan"];
const languages = ["Hindi", "Marathi", "Punjabi", "Kannada", "English"];
const crops = ["Wheat", "Rice", "Cotton", "Sugarcane", "Soybean", "Onion"];

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    state: "",
    district: "",
    village: "",
    landSize: "",
    crop: "",
    language: "",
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
    dispatch(registerUser(formData));
  };

  useEffect(() => {
    if (success) {
      toast.success(message || "Registered successfully!");
      toast.success('Now')
      dispatch(setInitialState());
      setTimeout(() => {
       
        navigate("/login");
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
          Farmer Signup
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Full Name"
            name="fullName"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Mobile Number"
            name="phone"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            type="password"
            label="Password"
            name="password"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            select
            label="State"
            name="state"
            margin="normal"
            value={formData.state}
            onChange={handleChange}
            required
          >
            {states.map((state) => (
              <MenuItem key={state} value={state}>
                {state}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            label="District"
            name="district"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Village/Town"
            name="village"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Land Size (in acres)"
            name="landSize"
            type="number"
            margin="normal"
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            select
            label="Primary Crop"
            name="crop"
            margin="normal"
            value={formData.crop}
            onChange={handleChange}
            required
          >
            {crops.map((crop) => (
              <MenuItem key={crop} value={crop}>
                {crop}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            select
            label="Preferred Language"
            name="language"
            margin="normal"
            value={formData.language}
            onChange={handleChange}
            required
          >
            {languages.map((lang) => (
              <MenuItem key={lang} value={lang}>
                {lang}
              </MenuItem>
            ))}
          </TextField>
          <Box mt={3}>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </Button>
          </Box>
        </form>
      </Paper>
      <ToastContainer position="top-right" autoClose={3000} />
    </Container>
  );
}
