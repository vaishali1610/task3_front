import React, { useEffect, useState } from "react";
import {
  Typography, Paper, Box, Button, Table, TableBody,
  TableCell, TableHead, TableRow, Dialog, DialogTitle,
  DialogContent, TextField, MenuItem, DialogActions
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ id:0, name:"", email:"", dob: "2000-01-01", password:"", role:"Student" });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if(!token || !role) navigate("/login");
    else fetchStudents();
  }, [token, role]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5110/api/Student", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const dataWithRole = res.data.map(s => ({ ...s, role: "Student" }));
      setStudents(dataWithRole);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch students");
    }
  };
  const handleOpenAdd = () => {
    setEditing(false);
    setForm({ id:0, name:"", email:"", dob: "2000-01-01", password:"", role:"Student" });
    setOpen(true);
  };

  const handleOpenEdit = (s) => {
    setEditing(true);
    setForm({ id:s.id, name:s.name, email:s.email, dob:s.dob, password:"", role:"Student" });
    setOpen(true);
  };

  const handleClose = () => setOpen(false);
  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      if (editing) {
        const payload = {
          id: form.id,
          name: form.name,
          email: form.email,
          dob: form.dob,
          passwordHash: "dummy"
        };
  
        await axios.put(`http://localhost:5110/api/Student/${form.id}`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        const payload = {
          name: form.name,
          email: form.email,
          dob: form.dob,
          password: form.password,
          role: "Student"
        };
  
        await axios.post("http://localhost:5110/api/Student", payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
  
      fetchStudents();
      handleClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.title || err.response?.data || "Operation failed");
    }
  };
  

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5110/api/Student/${id}`, {
        headers: { Authorization:`Bearer ${token}` }
      });
      fetchStudents();
    } catch(err){
      console.error(err);
      alert("Delete failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <Paper sx={{ p:3, m:3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
       <Typography variant="h4">Dashboard</Typography>
        <Button variant="contained" color="error" onClick={handleLogout}>Logout</Button>
      </Box>

      {role==="Teacher" && (
        <Button variant="contained" color="primary" onClick={handleOpenAdd}>Add Student</Button>
      )}

      <Table sx={{ mt:2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>DOB</TableCell>
            {role==="Teacher" && <TableCell>Actions</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map(s => (
            <TableRow key={s.id}>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.email}</TableCell>
              <TableCell>{s.dob}</TableCell>
              {role==="Teacher" && (
                <TableCell>
                  <Button variant="outlined" color="secondary" onClick={()=>handleOpenEdit(s)} sx={{mr:1}}>Edit</Button>
                  <Button variant="outlined" color="error" onClick={()=>handleDelete(s.id)}>Delete</Button>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editing?"Edit Student":"Add Student"}</DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" gap={2} mt={1}>
           <TextField id="student-name" label="Name" name="name" value={form.name} onChange={handleChange} fullWidth/>
<TextField id="student-email" label="Email" name="email" value={form.email} onChange={handleChange} fullWidth/>
<TextField id="student-dob" label="DOB" type="date" name="dob" value={form.dob} onChange={handleChange} InputLabelProps={{shrink:true}} fullWidth/>


            {!editing && (
             <TextField id="student-password" label="Password" type="password" name="password" value={form.password} onChange={handleChange} fullWidth/>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={handleSubmit}>{editing?"Update":"Add"}</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default Dashboard;
