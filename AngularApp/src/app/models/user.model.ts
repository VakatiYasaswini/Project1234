// Used for login API request body
export interface LoginModel {
  emailId: string;
  password: string;
}

// Used for participant registration request body
export interface RegisterModel {
  emailId: string;
  userName: string;
  password: string;
}

// What the API returns after successful login
export interface AuthResponse {
  token: string;
  role: string;
  emailId: string;
  userName: string;
}