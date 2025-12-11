import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import { BottomNavigation, BottomNavigationAction, Container, Paper, Table, TableBody, TableHead, Typography, Box, Card, CardContent } from '@mui/material';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import CustomBarChart from '../../components/CustomBarChart'
import { useTheme } from '@mui/material/styles';

import InsertChartIcon from '@mui/icons-material/InsertChart';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TableChartIcon from '@mui/icons-material/TableChart';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import { StyledTableCell, StyledTableRow } from '../../components/styles';

const StudentSubjects = () => {

    const theme = useTheme();
    const dispatch = useDispatch();
    const { subjectsList, sclassDetails } = useSelector((state) => state.sclass);
    const { userDetails, currentUser, loading, response, error } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, "Student"));
    }, [dispatch, currentUser._id])

    if (response) { console.log(response) }
    else if (error) { console.log(error) }

    const [subjectMarks, setSubjectMarks] = useState([]);
    const [selectedSection, setSelectedSection] = useState('table');

    useEffect(() => {
        if (userDetails) {
            setSubjectMarks(userDetails.examResult || []);
        }
    }, [userDetails])

    useEffect(() => {
        if (subjectMarks === []) {
            dispatch(getSubjectList(currentUser.sclassName._id, "ClassSubjects"));
        }
    }, [subjectMarks, dispatch, currentUser.sclassName._id]);

    const handleSectionChange = (event, newSection) => {
        setSelectedSection(newSection);
    };

    const renderTableSection = () => {
        return (
            <Card sx={{ 
                mb: 4, 
                borderRadius: 4,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
            }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" align="center" gutterBottom 
                        sx={{ 
                            mb: 4, 
                            color: theme.palette.primary.main,
                            fontWeight: 600,
                            letterSpacing: '-0.025em'
                        }}>
                        Subject Marks
                    </Typography>
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead>
                            <StyledTableRow sx={{ backgroundColor: theme.palette.grey[50] }}>
                                <StyledTableCell sx={{ 
                                    fontWeight: 600, 
                                    color: theme.palette.primary.main,
                                    fontSize: '1rem',
                                    py: 2
                                }}>
                                    Subject
                                </StyledTableCell>
                                <StyledTableCell sx={{ 
                                    fontWeight: 600, 
                                    color: theme.palette.primary.main,
                                    fontSize: '1rem',
                                    py: 2
                                }}>
                                    Marks
                                </StyledTableCell>
                            </StyledTableRow>
                        </TableHead>
                        <TableBody>
                            {subjectMarks.map((result, index) => {
                                if (!result.subName || !result.marksObtained) {
                                    return null;
                                }
                                return (
                                    <StyledTableRow key={index} sx={{ 
                                        '&:hover': { backgroundColor: theme.palette.grey[50] },
                                        transition: 'background-color 0.2s ease'
                                    }}>
                                        <StyledTableCell sx={{ 
                                            color: theme.palette.text.primary,
                                            fontSize: '0.95rem',
                                            py: 2.5
                                        }}>
                                            {result.subName.subName}
                                        </StyledTableCell>
                                        <StyledTableCell sx={{ 
                                            color: result.marksObtained >= 80 ? theme.palette.success.main : 
                                                   result.marksObtained >= 60 ? theme.palette.warning.main : 
                                                   theme.palette.error.main,
                                            fontWeight: 600,
                                            fontSize: '0.95rem',
                                            py: 2.5
                                        }}>
                                            {result.marksObtained}
                                        </StyledTableCell>
                                    </StyledTableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        );
    };

    const renderChartSection = () => {
        return (
            <Card sx={{ 
                mb: 4, 
                borderRadius: 4,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
            }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" align="center" gutterBottom 
                        sx={{ 
                            mb: 4, 
                            color: theme.palette.primary.main,
                            fontWeight: 600,
                            letterSpacing: '-0.025em'
                        }}>
                        Performance Chart
                    </Typography>
                    <Box sx={{ 
                        height: 400, 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center',
                        backgroundColor: theme.palette.background.default,
                        borderRadius: 3,
                        p: 3
                    }}>
                        <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
                    </Box>
                </CardContent>
            </Card>
        );
    };

    const renderClassDetailsSection = () => {
        return (
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Card sx={{ 
                    borderRadius: 4,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
                }}>
                    <CardContent sx={{ p: 6 }}>
                        <Typography variant="h4" align="center" gutterBottom 
                            sx={{ 
                                mb: 4, 
                                color: theme.palette.primary.main,
                                fontWeight: 600,
                                letterSpacing: '-0.025em'
                            }}>
                            Class Details
                        </Typography>
                        
                        <Box sx={{ textAlign: 'center', mb: 4 }}>
                            <Typography variant="h5" gutterBottom 
                                sx={{ 
                                    color: theme.palette.text.primary,
                                    fontWeight: 500,
                                    mb: 2
                                }}>
                                You are currently in Class {sclassDetails && sclassDetails.sclassName}
                            </Typography>
                            <Typography variant="h6" 
                                sx={{ 
                                    color: theme.palette.text.secondary,
                                    fontWeight: 400
                                }}>
                                Your current subjects:
                            </Typography>
                        </Box>

                        <Box sx={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                            gap: 3,
                            mt: 4
                        }}>
                            {subjectsList &&
                                subjectsList.map((subject, index) => (
                                    <Card key={index} sx={{ 
                                        backgroundColor: theme.palette.grey[50],
                                        borderRadius: 3,
                                        transition: 'all 0.3s ease',
                                        '&:hover': {
                                            transform: 'translateY(-2px)',
                                            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                                            backgroundColor: '#ffffff'
                                        }
                                    }}>
                                        <CardContent sx={{ p: 3, textAlign: 'center' }}>
                                            <Typography variant="h6" 
                                                sx={{ 
                                                    color: theme.palette.primary.main,
                                                    fontWeight: 600,
                                                    mb: 1
                                                }}>
                                                {subject.subName}
                                            </Typography>
                                            <Typography variant="body2" 
                                                sx={{ 
                                                    color: theme.palette.text.secondary,
                                                    fontWeight: 500
                                                }}>
                                                {subject.subCode}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                ))}
                        </Box>
                    </CardContent>
                </Card>
            </Container>
        );
    };

    return (
        <>
            {loading ? (
                <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    height: '60vh',
                    flexDirection: 'column'
                }}>
                    <Typography variant="h6" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
                        Loading your subjects...
                    </Typography>
                    <Box sx={{ 
                        width: 60, 
                        height: 60, 
                        border: `4px solid ${theme.palette.grey[200]}`,
                        borderTop: `4px solid ${theme.palette.primary.main}`,
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }} />
                </Box>
            ) : (
                <Container maxWidth="lg" sx={{ py: 4, pb: 10 }}>
                    {subjectMarks && Array.isArray(subjectMarks) && subjectMarks.length > 0
                        ?
                        (<>
                            {selectedSection === 'table' && renderTableSection()}
                            {selectedSection === 'chart' && renderChartSection()}

                            <Paper sx={{ 
                                position: 'fixed', 
                                bottom: 20, 
                                left: '50%', 
                                transform: 'translateX(-50%)',
                                borderRadius: 4,
                                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                                background: 'rgba(255, 255, 255, 0.95)',
                                backdropFilter: 'blur(10px)',
                                maxWidth: 400,
                                mx: 'auto'
                            }} elevation={3}>
                                <BottomNavigation 
                                    value={selectedSection} 
                                    onChange={handleSectionChange} 
                                    showLabels
                                    sx={{
                                        '& .MuiBottomNavigationAction-root': {
                                            color: theme.palette.text.secondary,
                                            '&.Mui-selected': {
                                                color: theme.palette.primary.main,
                                            },
                                            transition: 'all 0.3s ease',
                                            minWidth: 120,
                                            py: 1.5
                                        }
                                    }}
                                >
                                    <BottomNavigationAction
                                        label="Table View"
                                        value="table"
                                        icon={selectedSection === 'table' ? <TableChartIcon /> : <TableChartOutlinedIcon />}
                                    />
                                    <BottomNavigationAction
                                        label="Chart View"
                                        value="chart"
                                        icon={selectedSection === 'chart' ? <InsertChartIcon /> : <InsertChartOutlinedIcon />}
                                    />
                                </BottomNavigation>
                            </Paper>
                        </>)
                        :
                        (<>
                            {renderClassDetailsSection()}
                        </>)
                    }
                </Container>
            )}
            <style jsx>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </>
    );
};

export default StudentSubjects;