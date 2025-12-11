#!/bin/bash

# Deployment script for MERN School Management System

echo "Starting deployment process..."

# Install dependencies
echo "Installing backend dependencies..."
cd backend
npm install

# Install frontend dependencies and build
echo "Building frontend..."
cd ../frontend
npm install
npm run build

# Copy build to backend static folder
mkdir -p ../backend/static
cp -r build/* ../backend/static/

echo "Deployment preparation complete!"
echo "You can now deploy the backend folder to your hosting service."