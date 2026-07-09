export type UserRole = 'admin' | 'student';
export type UserStatus = 'active' | 'inactive' | 'suspended';

export type Profile = {
  id: string;
  username: string;
  full_name: string;
  email: string;
  role: UserRole;
  phone?: string | null;
  status: UserStatus;
};
