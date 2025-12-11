import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Checkbox, TextField, Grid, Alert,
  Dialog, DialogTitle, DialogContent, DialogActions, Chip
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import CustomSelect from '../../../components/CustomSelect';
import { BlueButton, PurpleButton } from '../../../components/buttonStyles';
import { useDispatch, useSelector } from 'react-redux';
import { updateStudentFields } from '../../../redux/studentRelated/studentHandle';

const BulkAttendanceManager = ({ students, subjectID, subjectName, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [attendanceDate, setAttendanceDate] = useState(dayjs());
  const [attendanceRecords, setAttendanceRecords] = useState({});
  const [bulkStatus, setBulkStatus] = useState('');
  const [selectAll, setSelectAll] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Initialize attendance records for all students
    const initialRecords = {};
    students.forEach(student => {
      initialRecords[student.id] = {
        studentID: student.id,
        studentName: student.name,
        status: 'Present', // Default to Present
        rollNum: student.rollNum
      };
    });
    setAttendanceRecords(initialRecords);
  }, [students]);

  const handleStatusChange = (studentID, status) => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentID]: {
        ...prev[studentID],
        status: status
      }
    }));
  };

  const handleSelectAll = (event) => {
    const checked = event.target.checked;
    setSelectAll(checked);
    if (checked && bulkStatus) {
      const newRecords = { ...attendanceRecords };
      Object.keys(newRecords).forEach(studentID => {
        newRecords[studentID].status = bulkStatus;
      });
      setAttendanceRecords(newRecords);
    } else if (!checked) {
      // When unchecking "select all", reset to default "Present" status
      const newRecords = { ...attendanceRecords };
      Object.keys(newRecords).forEach(studentID => {
        newRecords[studentID].status = 'Present';
      });
      setAttendanceRecords(newRecords);
      setBulkStatus('');
    }
  };

  const handleBulkStatusChange = (status) => {
    setBulkStatus(status);
    if (selectAll) {
      const newRecords = { ...attendanceRecords };
      Object.keys(newRecords).forEach(studentID => {
        newRecords[studentID].status = status;
      });
      setAttendanceRecords(newRecords);
    }
  };

  const applyBulkStatusToAll = () => {
    if (bulkStatus) {
      const newRecords = { ...attendanceRecords };
      Object.keys(newRecords).forEach(studentID => {
        newRecords[studentID].status = bulkStatus;
      });
      setAttendanceRecords(newRecords);
      setSelectAll(true);
    }
  };

  const handleSubmitAttendance = async () => {
    setLoading(true);
    setMessage('');
    
    try {
      const attendanceData = Object.values(attendanceRecords).map(record => ({
        studentID: record.studentID,
        status: record.status,
        date: attendanceDate.toISOString().split('T')[0]
      }));

      // Submit attendance for each student
      for (const record of attendanceData) {
        await dispatch(updateStudentFields(
          record.studentID,
          { 
            subId: subjectID,
            attendanceData: record 
          },
          "UpdateStudentAttendance"
        ));
      }

      setMessage('Attendance updated successfully!');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    } catch (error) {
      setMessage('Error updating attendance. Please try again.');
      console.error('Attendance update error:', error);
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    { value: 'Present', label: '✓ Present', color: '#2e7d32', icon: '✓' },
    { value: 'Absent', label: '✗ Absent', color: '#d32f2f', icon: '✗' }
  ];

  return (
    <Dialog open={true} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Chip label={subjectName} color="primary" />
          <Typography variant="h6">Bulk Attendance Management</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {message && (
          <Alert severity={message.includes('Error') ? 'error' : 'success'} sx={{ mb: 3 }}>
            {message}
          </Alert>
        )}
        
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Attendance Date"
                value={attendanceDate}
                onChange={(newValue) => setAttendanceDate(newValue)}
                renderInput={(params) => <TextField {...params} fullWidth />}
                disableFuture
              />
            </LocalizationProvider>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <CustomSelect
                label="Bulk Set Status"
                value={bulkStatus}
                onChange={(e) => handleBulkStatusChange(e.target.value)}
                options={statusOptions}
                fullWidth
              />
              <BlueButton
                variant="contained"
                onClick={applyBulkStatusToAll}
                disabled={!bulkStatus}
                sx={{ 
                  borderRadius: 3,
                  px: 2,
                  py: 0.8,
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  minWidth: '100px'
                }}
              >
                Apply All
              </BlueButton>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
              <Checkbox
                checked={selectAll}
                onChange={handleSelectAll}
                disabled={!bulkStatus}
              />
              <Typography variant="body2">Select All Students</Typography>
            </Box>
          </Grid>
        </Grid>

        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                <TableCell sx={{ fontWeight: 600 }}>Roll Number</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Student Name</TableCell>
                <TableCell sx={{ fontWeight: 600, textAlign: 'center' }}>Attendance Status</TableCell>
                <TableCell sx={{ fontWeight: 600, textAlign: 'center' }}>Quick Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id} hover>
                  <TableCell>{student.rollNum}</TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell align="center">
                    <CustomSelect
                      value={attendanceRecords[student.id]?.status || 'Present'}
                      onChange={(e) => handleStatusChange(student.id, e.target.value)}
                      options={statusOptions}
                      fullWidth={false}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <Button
                        size="small"
                        variant={attendanceRecords[student.id]?.status === 'Present' ? 'contained' : 'outlined'}
                        color="success"
                        onClick={() => handleStatusChange(student.id, 'Present')}
                        sx={{ minWidth: '60px' }}
                      >
                        ✓
                      </Button>
                      <Button
                        size="small"
                        variant={attendanceRecords[student.id]?.status === 'Absent' ? 'contained' : 'outlined'}
                        color="error"
                        onClick={() => handleStatusChange(student.id, 'Absent')}
                        sx={{ minWidth: '60px' }}
                      >
                        ✗
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      
      <DialogActions sx={{ p: 3 }}>
        <BlueButton onClick={onClose} variant="outlined">
          Cancel
        </BlueButton>
        <PurpleButton 
          onClick={handleSubmitAttendance} 
          variant="contained"
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save Attendance'}
        </PurpleButton>
      </DialogActions>
    </Dialog>
  );
};

export default BulkAttendanceManager;
