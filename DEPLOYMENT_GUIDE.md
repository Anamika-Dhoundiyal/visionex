# Deployment Guide for MERN School Management System

## Quick Deployment Options

### Option 1: Render (Recommended - Free Tier)
1. Go to https://render.com
2. Sign up for a free account
3. Create a new Web Service
4. Connect your GitHub repository
5. Use the configuration in `render.yaml`
6. Set environment variables:
   - `MONGO_URL`: Your MongoDB connection string (use MongoDB Atlas for free)
   - `NODE_ENV`: production

### Option 2: Railway (Alternative - Free Tier)
1. Go to https://railway.app
2. Sign up for a free account
3. Create a new project
4. Deploy from GitHub
5. Set environment variables similar to above

### Option 3: Manual Deployment
1. **Prepare the build:**
   ```bash
   # Run the deployment script
   bash deploy.sh
   ```

2. **Database Setup:**
   - Create a free MongoDB Atlas account: https://www.mongodb.com/cloud/atlas
   - Create a new cluster
   - Get your connection string
   - Replace `localhost` with your Atlas connection string

3. **Deploy Backend:**
   - Use services like Heroku, DigitalOcean, or any Node.js hosting
   - Deploy the `backend` folder with your production environment variables

4. **Deploy Frontend:**
   - The frontend build is in `frontend/build`
   - Can be served as static files or deployed to Netlify/Vercel

## Environment Variables Required

```bash
# Backend (.env file)
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/school
NODE_ENV=production
PORT=5000

# Frontend (if using separate frontend hosting)
REACT_APP_API_URL=https://your-backend-url.com
```

## Post-Deployment Steps

1. **Test the API endpoints:**
   - Check `/health` endpoint
   - Test authentication endpoints
   - Verify database connection

2. **Set up SSL:**
   - Most hosting services provide free SSL
   - Ensure HTTPS is enabled

3. **Monitor logs:**
   - Check application logs regularly
   - Monitor database connection
   - Set up alerts if needed

## Access URLs After Deployment

- **Backend API**: `https://your-app-name.onrender.com/api`
- **Frontend**: `https://your-app-name-frontend.onrender.com`
- **Health Check**: `https://your-app-name.onrender.com/health`

## Support

If you encounter issues during deployment:
1. Check the logs in your hosting dashboard
2. Verify all environment variables are set correctly
3. Ensure MongoDB Atlas allows connections from your hosting IP
4. Test locally first with production environment variables