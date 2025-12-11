import React from 'react'
import { Box, Paper, Typography, Grid } from '@mui/material'
import DashboardHero from '../../assets/dashboard-analytics-hero.svg'

const AnalyticsHero = ({ userRole = 'AI' }) => {
  return (
    <Paper elevation={8} sx={{ borderRadius: 3, overflow: 'hidden' }}>
      <Box position="relative">
        <Box component="img" src={DashboardHero} alt="AI Analytics Dashboard" sx={{ width: '100%', height: 'auto', display: 'block' }} />
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: 'rgba(10,37,64,0.75)',
            color: '#fff',
            p: 2.5
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ bgcolor: 'rgba(255,255,255,0.2)', p: 1, borderRadius: '50%' }}>
              <Box sx={{ width: 24, height: 24, borderRadius: '50%', border: '2px solid #fff' }} />
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>{userRole} User Dashboard</Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>Advanced analytics and insights</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ p: 2.5, background: 'linear-gradient(90deg, #f0f5fa 0%, #eef3f9 100%)' }}>
        <Grid container spacing={2}>
          <Grid item xs={4}>
            <Box textAlign="center">
              <Typography sx={{ color: 'primary.main', fontWeight: 700 }} variant="h6">99.5%</Typography>
              <Typography variant="caption" color="text.secondary">Recognition Accuracy</Typography>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box textAlign="center">
              <Typography sx={{ color: 'secondary.main', fontWeight: 700 }} variant="h6">Real-time</Typography>
              <Typography variant="caption" color="text.secondary">Data Processing</Typography>
            </Box>
          </Grid>
          <Grid item xs={4}>
            <Box textAlign="center">
              <Typography sx={{ color: 'accent.purple', fontWeight: 700 }} variant="h6">AI-Powered</Typography>
              <Typography variant="caption" color="text.secondary">Insights & Predictions</Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  )
}

export default AnalyticsHero