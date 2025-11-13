#!/bin/bash

echo "🚀 Starting Todo App in Development Mode..."

# Check if node_modules exist
if [ ! -d "node_modules" ]; then
    echo "❌ Dependencies not installed. Running setup first..."
    ./setup.sh
fi

# Check if package.json is the monorepo version
if [ ! -f "package.json" ] || ! grep -q "todo-monorepo" package.json; then
    echo "📦 Setting up monorepo package.json..."
    cp package-root.json package.json
fi

# Start the applications
echo "🚀 Starting backend and frontend..."
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:3001"
echo "   API Docs: http://localhost:3001/api"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

npm run dev
