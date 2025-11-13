#!/bin/bash

echo "🚀 Setting up Todo App Monorepo..."

# Check if PostgreSQL is running
echo "⏳ Checking PostgreSQL connection..."
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL first."
    exit 1
fi

# Copy root package.json
echo "📦 Setting up monorepo package.json..."
cp package-root.json package.json

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install concurrently globally if not present
if ! command -v concurrently &> /dev/null; then
    echo "📦 Installing concurrently globally..."
    npm install -g concurrently
fi

# Build shared package
echo "🔨 Building shared types..."
cd packages/shared
npm run build
cd ../..

# Setup backend
echo "⚙️  Setting up backend..."
cd apps/backend

# Generate Prisma client
echo "🗄️  Generating Prisma client..."
npx prisma generate

# Run migrations
echo "🗄️  Running database migrations..."
npx prisma migrate dev --name init

# Seed database (optional)
read -p "Do you want to seed the database with test data? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🌱 Seeding database..."
    npm run prisma:seed
fi

cd ../..

echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Make sure PostgreSQL is running"
echo "2. Update DATABASE_URL in apps/backend/.env if needed"
echo "3. Run 'npm run dev' to start both frontend and backend"
echo ""
echo "🌐 Applications will be available at:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:3001"
echo "   API Docs: http://localhost:3001/api"
echo ""
echo "📧 Default test accounts (if seeded):"
echo "   Admin:  admin@example.com / password123"
echo "   User:   user@example.com / password123"
echo "   Viewer: viewer@example.com / password123"
