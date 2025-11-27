// Mock authentication service - in a real app, this would connect to a backend
class AuthService {
  constructor() {
    this.users = JSON.parse(localStorage.getItem('mindGardenUsers')) || [];
    this.currentUser = JSON.parse(localStorage.getItem('mindGardenCurrentUser')) || null;
  }

  async signUp(email, password, name) {
    // Check if user already exists
    const existingUser = this.users.find(user => user.email === email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      password, // In real app, this should be hashed
      name,
      createdAt: new Date().toISOString()
    };

    this.users.push(newUser);
    localStorage.setItem('mindGardenUsers', JSON.stringify(this.users));

    // Auto login after signup
    return this.signIn(email, password);
  }

  async signIn(email, password) {
    const user = this.users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Remove password from user object before storing
    const { password: _, ...userWithoutPassword } = user;
    this.currentUser = userWithoutPassword;
    localStorage.setItem('mindGardenCurrentUser', JSON.stringify(userWithoutPassword));

    return userWithoutPassword;
  }

  signOut() {
    this.currentUser = null;
    localStorage.removeItem('mindGardenCurrentUser');
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isAuthenticated() {
    return !!this.currentUser;
  }
}

export const authService = new AuthService();