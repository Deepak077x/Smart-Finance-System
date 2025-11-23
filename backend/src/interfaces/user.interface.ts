import { Document } from 'mongoose';

export interface IUser extends Document {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
  
  // Methods
  comparePassword(candidatePassword: string): Promise<boolean>;
  getSignedJwtToken(): string;
}

export interface IUserInput {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'user';
  status?: 'active' | 'suspended';
}

export interface IUserResponse {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
  createdAt: Date;
}
