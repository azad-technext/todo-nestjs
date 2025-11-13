# Todo App Monorepo

A modern, full-stack task management application built as a monorepo with NestJS backend and Next.js frontend.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control (Admin, User, Viewer)
- **Task Management**: Complete CRUD operations for tasks with ownership tracking
- **Modern UI**: Responsive design with Tailwind CSS and shadcn/ui components
- **Real-time Updates**: Optimistic updates with TanStack Query
- **Form Validation**: Client and server-side validation with Zod and React Hook Form
- **Toast Notifications**: User feedback with Sonner toast library
- **Type Safety**: Full TypeScript support with shared types between frontend and backend

## 📁 Project Structure

```
todo-nestjs/
├── apps/
│   ├── backend/          # NestJS backend API
│   │   ├── src/
│   │   ├── prisma/       # Database schema and migrations
│   │   └── package.json
│   └── frontend/         # Next.js frontend application
│       ├── app/          # App router pages
│       ├── components/   # Reusable UI components
│       ├── lib/          # Utilities and API client
│       └── package.json
├── packages/
│   └── shared/           # Shared types and interfaces
│       ├── src/
│       └── package.json
└── package-root.json     # Monorepo root package.json
```

## 🛠️ Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **Prisma** - Next-generation ORM
- **PostgreSQL** - Relational database
- **JWT** - Authentication
- **Swagger** - API documentation
- **bcrypt** - Password hashing

### Frontend
- **Next.js 14** - React framework with App Router
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - UI component library
- **Lucide React** - Icon library
- **Sonner** - Toast notifications

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**
   ```bash
   cd todo-nestjs
   ```

2. **Copy the root package.json**
   ```bash
   mv package-root.json package.json
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Set up environment variables**

   Backend (.env in apps/backend/):
   ```bash
   cp apps/backend/.env.example apps/backend/.env
   ```
   Update the DATABASE_URL with your PostgreSQL connection string.

   Frontend (.env.local in apps/frontend/):
   ```bash
   cp apps/frontend/.env.local.example apps/frontend/.env.local
   ```

5. **Set up the database**
   ```bash
   # Generate Prisma client
   cd apps/backend
   npx prisma generate
   
   # Run migrations
   npx prisma migrate dev
   
   # (Optional) Seed the database
   npm run prisma:seed
   ```

## 🚀 Running the Application

### Development Mode

From the root directory:

```bash
# Run both frontend and backend
npm run dev

# Or run separately:
npm run dev:backend   # Backend on http://localhost:3001
npm run dev:frontend  # Frontend on http://localhost:3000
```

### Production Build

```bash
# Build all applications
npm run build

# Or build separately:
npm run build:backend
npm run build:frontend
```

## 📚 API Documentation

Once the backend is running, you can access the Swagger API documentation at:
```
http://localhost:3001/api
```

## 🔑 User Roles

The application supports three user roles:

- **ADMIN**: Full access to all features, can delete any task
- **USER**: Can create, read, and update their own tasks
- **VIEWER**: Can only view tasks (read-only access)

## 🧪 Testing

### Default Test Users

If you run the seed script, the following test users will be created:

- Admin: `admin@example.com` / `password123`
- User: `user@example.com` / `password123`
- Viewer: `viewer@example.com` / `password123`

## 📱 Features Overview

### Authentication
- User registration with email and password
- Secure login with JWT tokens
- Persistent sessions with localStorage
- Protected routes and API endpoints

### Task Management
- Create new tasks with title and optional description
- Mark tasks as completed/incomplete
- Edit task details
- Delete tasks (Admin only)
- Real-time UI updates
- Ownership tracking

### User Interface
- Responsive design for mobile and desktop
- Dark mode support (CSS variables)
- Loading states and error handling
- Toast notifications for user feedback
- Modern, clean UI with animations

## 🔄 Database Schema

### User Model
```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  role      Role     @default(USER)
  tasks     Task[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Task Model
```prisma
model Task {
  id          String   @id @default(uuid())
  title       String
  description String?
  completed   Boolean  @default(false)
  owner       User?    @relation(fields: [ownerId], references: [id])
  ownerId     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🐛 Known Issues

- Some ESLint warnings about setState in useEffect (can be safely ignored)
- Tailwind v4 CSS warnings (backward compatible)

## 💡 Future Enhancements

- [ ] Add task categories/tags
- [ ] Implement task priority levels
- [ ] Add due dates and reminders
- [ ] Implement team collaboration features
- [ ] Add task comments and attachments
- [ ] Implement search and filter functionality
- [ ] Add data export functionality
- [ ] Implement real-time updates with WebSockets
