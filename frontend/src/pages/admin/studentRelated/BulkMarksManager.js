import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { 
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, TextField, Grid, Alert, Dialog, 
  DialogTitle, DialogContent, DialogActions, Chip, FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { BlueButton, PurpleButton } from '../../../components/buttonStyles';
import { useDispatch, useSelector } from 'react-redux';
import { updateStudentFields } from '../../../redux/studentRelated/studentHandle';

const BulkMarksManager = ({ students, subjectID, subjectName, onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const [examDate, setExamDate] = useState(dayjs());
  const [examType, setExamType] = useState('');
  const [marksRecords, setMarksRecords] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const examTypes = [
    { value: 'Quiz', label: 'Quiz' },
    { value: 'Assignment', label: 'Assignment' },
    { value: 'Midterm', label: 'Midterm' },
    { value: 'Final', label: 'Final Exam' },
    { value: 'Practical', label: 'Practical' }
  ];

  useEffect(() => {
    // Initialize marks records for all students
    const initialRecords = {};
    students.forEach(student => {
      initialRecords[student.id] = {
        studentID: student.id,
        studentName: student.name,
        marksObtained: '',
        totalMarks: '100',
        rollNum: student.rollNum
      };
    });
    setMarksRecords(initialRecords);
  }, [students]);

  const handleMarksChange = (studentID, field, value) => {
    setMarksRecords(prev => ({
      ...prev,
      [studentID]: {
        ...prev[studentID],
        [field]: value
      }
    }));
  };

  const handleSetAllMarks = (marks) => {
    // Only update students who don't have marks set yet (empty or 0)
    const newRecords = { ...marksRecords };
    Object.keys(newRecords).forEach(studentID => {
      if (!newRecords[studentID].marksObtained || newRecords[studentID].marksObtained === '0') {
        newRecords[studentID].marksObtained = marks;
      }
    });
    setMarksRecords(newRecords);
  };

  const handleSetAllTotalMarks = (totalMarks) => {
    // Only update students who don't have total marks set yet (empty or 0)
    const newRecords = { ...marksRecords };
    Object.keys(newRecords).forEach(studentID => {
      if (!newRecords[studentID].totalMarks || newRecords[studentID].totalMarks === '0') {
        newRecords[studentID].totalMarks = totalMarks;
      }
    });
    setMarksRecords(newRecords);
  };

  const clearAllMarks = () => {
    const newRecords = { ...marksRecords };
    Object.keys(newRecords).forEach(studentID => {
      newRecords[studentID].marksObtained = '';
      newRecords[studentID].totalMarks = '100';
    });
    setMarksRecords(newRecords);
  };

  const validateMarks = () => {
    for (const record of Object.values(marksRecords)) {
      const marks = parseFloat(record.marksObtained);
      const total = parseFloat(record.totalMarks);
      
      if (isNaN(marks) || isNaN(total)) {
        setMessage('Please enter valid numbers for marks');
        return false;
      }
      
      if (marks < 0 || marks > total) {
        setMessage(`Marks cannot be negative or exceed total marks for ${record.studentName}`);
        return false;
      }
    }
    return true;
  };

  const handleSubmitMarks = async () => {
    if (!validateMarks() || !examType) {
      return;
    }

    setLoading(true);
    setMessage('');
    
    try {
      const marksData = Object.values(marksRecords).map(record => ({
        studentID: record.studentID,
        marksObtained: parseFloat(record.marksObtained),
        totalMarks: parseFloat(record.totalMarks),
        examType: examType,
        examDate: examDate.toISOString().split('T')[0],
        percentage: ((parseFloat(record.marksObtained) / parseFloat(record.totalMarks)) * 100).toFixed(2)
      }));

      // Submit marks for each student
      for (const record of marksData) {
        await dispatch(updateStudentFields(
          record.studentID,
          { 
            subId: subjectID,
            marksData: record 
          },
          "UpdateStudentMarks"
        ));
      }

      setMessage('Marks updated successfully!');
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    } catch (error) {
      setMessage('Error updating marks. Please try again.');
      console.error('Marks update error:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateGrade = (marksObtained, totalMarks) => {
    const percentage = (marksObtained / totalMarks) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  return (
    <Dialog open={true} onClose={onClose} maxWidth="xl" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Chip label={subjectName} color="primary" />
          <Typography variant="h6">Bulk Marks Management</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {message && (
          <Alert severity={message.includes('Error') ? 'error' : 'success'} sx={{ mb: 3 }}>
            {message}
          </Alert>
        )}
        
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Exam Date"
                value={examDate}
                onChange={(newValue) => setExamDate(newValue)}
                renderInput={(params) => <TextField {...params} fullWidth />}
                disableFuture
              />
            </LocalizationProvider>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel id="exam-type-label">Exam Type</InputLabel>
              <Select
                labelId="exam-type-label"
                id="exam-type"
                value={examType}
                label="Exam Type"
                onChange={(e) => setExamType(e.target.value)}
                required
              >
                {examTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                label="Set All Marks"
                type="number"
                placeholder="e.g., 85"
                onChange={(e) => e.target.value && handleSetAllMarks(e.target.value)}
                sx={{ flex: 1 }}
                size="small"
              />
              <TextField
                label="Total Marks"
                type="number"
                value="100"
                onChange={(e) => handleSetAllTotalMarks(e.target.value)}
                sx={{ flex: 1 }}
                size="small"
              />
            </Box>
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              <Typography variant="caption" color="text.secondary">
                Tip: Only applies to empty marks fields
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              <PurpleButton
                variant="contained"
                onClick={clearAllMarks}
                sx={{ 
                  borderRadius: 3,
                  px: 2,
                  py: 0.8,
                  fontSize: '0.875rem',
                  fontWeight: 500
                }}
              >
                Clear All
              </PurpleButton>
            </Box>
          </Grid>
        </Grid>

        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                <TableCell sx={{ fontWeight: 600 }}>Roll Number</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Student Name</TableCell>
                <TableCell sx={{ fontWeight: 600, textAlign: 'center' }}>Marks Obtained</TableCell>
                <TableCell sx={{ fontWeight: 600, textAlign: 'center' }}>Total Marks</TableCell>
                <TableCell sx={{ fontWeight: 600, textAlign: 'center' }}>Percentage</TableCell>
                <TableCell sx={{ fontWeight: 600, textAlign: 'center' }}>Grade</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => {
                const record = marksRecords[student.id];
                const percentage = record?.marksObtained && record?.totalMarks 
                  ? ((parseFloat(record.marksObtained) / parseFloat(record.totalMarks)) * 100).toFixed(2)
                  : '0.00';
                const grade = record?.marksObtained && record?.totalMarks 
                  ? calculateGrade(parseFloat(record.marksObtained), parseFloat(record.totalMarks))
                  : '-';

                return (
                  <TableRow key={student.id} hover>
                    <TableCell>{student.rollNum}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell align="center">
                      <TextField
                        type="number"
                        value={record?.marksObtained || ''}
                        onChange={(e) => handleMarksChange(student.id, 'marksObtained', e.target.value)}
                        size="small"
                        sx={{ width: '100px' }}
                        inputProps={{ min: 0, max: record?.totalMarks || 100 }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <TextField
                        type="number"
                        value={record?.totalMarks || '100'}
                        onChange={(e) => handleMarksChange(student.id, 'totalMarks', e.target.value)}
                        size="small"
                        sx={{ width: '100px' }}
                        inputProps={{ min: 1 }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip 
                        label={`${percentage}%`} 
                        color={parseFloat(percentage) >= 60 ? 'success' : 'warning'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip 
                        label={grade} 
                        color={grade === 'F' ? 'error' : 'primary'}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>
      
      <DialogActions sx={{ p: 3 }}>
        <BlueButton onClick={onClose} variant="outlined">
          Cancel
        </BlueButton>
        <PurpleButton 
          onClick={handleSubmitMarks} 
          variant="contained"
          disabled={loading || !examType}
        >
          {loading ? 'Saving...' : 'Save Marks'}
        </PurpleButton>
      </DialogActions>
    </Dialog>
  );
};

export default BulkMarksManager;
