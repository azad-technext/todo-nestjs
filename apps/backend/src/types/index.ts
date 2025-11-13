// Re-export Prisma types with proper typing
export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
  VIEWER = 'VIEWER',
}

export interface User {
  id: string;
  email: string;
  password: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string | null;
  completed: boolean;
  ownerId?: string | null;
  owner?: User | null;
  createdAt: Date;
  updatedAt: Date;
}
