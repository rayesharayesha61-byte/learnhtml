import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography, 
  Button,
  Card,
  CardContent,
  TextField,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  IconButton,
  Avatar,
  Container,
  Box
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

function Mui() {
  const [openDialog, setOpenDialog] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [student, setStudent] = useState({
    name: "",
    course: "",
    email: ""
  });


  const handleChange = (e) => {
 setStudent ({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    setOpenDialog(false);
    setOpenSnackbar(true);
  };

  return (
    <>
      {/* AppBar - Top Navigation */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Student Profile Dashboard</Typography>
        </Toolbar>
      </AppBar>

      {/* Container for Layout */}
      <Container maxWidth="md">
        <Box my={4}>
          <Grid container spacing={2} alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Student Info</Typography>
            </Grid>
            <Grid item>
              {/* Button - Open Form */}
             
 <Button variant="contained" onClick={() => setOpenDialog(true)}>
                Add Student
              </Button>
            </Grid>
          </Grid>

          {/* Card - Display Profile */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Grid container spacing={2} alignItems="center">
                <Grid item>
                  {/* Avatar */}
                  <Avatar sx={{ width: 64, height: 64 }}>S</Avatar>
                </Grid>
                <Grid item xs>
                  <Typography variant="h6">{student.name || "No Name"}</Typography>
                  <Typography color="text.secondary">{student.course || "No Course"}</Typography>
                  <Typography color="text.secondary">{student.email || "No Email"}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>
      </Container>

      {/* Dialog - Form Modal */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Add New Student</DialogTitle>
        <DialogContent>
          {/* TextFields */}
          <TextField
            margin="dense"
            name="name"
            label="Name"
            fullWidth
            variant="outlined"
            value={student.name}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            name="course"
            label="Course"
            fullWidth
            variant="outlined"
            value={student.course}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            name="email"
            label="Email"
            fullWidth
            variant="outlined"
          
  value={student.email}
            onChange={handleChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar - Alert */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        message="Student saved!"
        action={
          <IconButton size="small" onClick={() => setOpenSnackbar(false)}>
            <CloseIcon fontSize="small" />
          </IconButton>
        }
      />
    </>
  );
}

export default Mui;
