#!/bin/bash

# JANSAHAYAK - Start Script for Replit

echo "🇮🇳 Starting JANSAHAYAK - Citizen Services Platform..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if we're in production or development
if [ "$NODE_ENV" = "production" ]; then
    echo "🏗️ Building for production..."
    npm run build
    echo "🚀 Starting production server..."
    npx serve dist -l 3000
else
    echo "🔧 Starting development server..."
    npm run dev -- --host 0.0.0.0
fi
