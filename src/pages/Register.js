import React, { useState } from "react";
import { TextField, Button, Box, Typography, MenuItem } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");
  const [dob, setDob] = useState("2000-01-01"); 
  const navigate = useNavigate();

  const handleRegister = async () => {
   

    try {
      const payload = {
        name,
        email,
        password,
        role,
        dob, 
      };

      await axios.post("http://localhost:5110/api/Auth/register", payload);
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(
        "Registration failed. Make sure all fields are correct and DOB is valid."
      );
    }
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" mt={5} gap={2}>
      <Typography variant="h4">Register</Typography>

      <TextField id="name" label="Name" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
<TextField id="email" label="Email" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth />
<TextField id="password" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} fullWidth />
<TextField id="dob" label="Date of Birth" type="date" value={dob} onChange={(e) => setDob(e.target.value)} InputLabelProps={{shrink:true}} fullWidth />
<TextField id="role" label="Role" select value={role} onChange={(e) => setRole(e.target.value)} fullWidth>
  <MenuItem value="Student">Student</MenuItem>
  <MenuItem value="Teacher">Teacher</MenuItem>
</TextField>

<Button 
  id="registerBtn" 
  variant="contained" 
  color="primary" 
  onClick={handleRegister}
>
  Register
</Button>

    </Box>
  );
};

export default Register;
