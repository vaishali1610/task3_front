import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5110/api/Auth/login",
        { email, password },
        { withCredentials: false } 
      );

      if (res.status === 200 && res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        console.log("Login successful!");

        setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 200);
      } else {
        console.log("Invalid credentials or token missing");
      }
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      mt={5}
      gap={2}
      sx={{ width: "300px", margin: "auto" }}
    >
      <Typography variant="h4" textAlign="center">
        Login
      </Typography>

      <TextField
        id="email"
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
      />

      <TextField
        id="password"
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
      />

      <Button
        id="loginBtn"
        variant="contained"
        onClick={handleLogin}
        sx={{ mt: 2, borderRadius: 2 }}
      >
        Login
      </Button>
    </Box>
  );
};

export default Login;
