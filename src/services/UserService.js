const User = require('../entities/User');

/**
 * Service class for User operations
 */
class UserService {
  constructor() {
    this.users = [];
    this.nextId = 1;
  }

  /**
   * Create a new user
   */
  createUser(name, email) {
    const user = new User(this.nextId++, name, email);
    user.validate();
    this.users.push(user);
    return user;
  }

  /**
   * Get all users
   */
  getAllUsers() {
    return this.users;
  }

  /**
   * Get user by id
   */
  getUserById(id) {
    return this.users.find(user => user.id === id);
  }

  /**
   * Get user by email
   */
  getUserByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  /**
   * Update a user
   */
  updateUser(id, name, email) {
    const user = this.getUserById(id);
    if (!user) {
      throw new Error('User not found');
    }
    if (name !== undefined && name !== null) user.name = name;
    if (email !== undefined && email !== null) user.email = email;
    user.validate();
    return user;
  }

  /**
   * Delete a user
   */
  deleteUser(id) {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) {
      throw new Error('User not found');
    }
    this.users.splice(index, 1);
    return true;
  }

  /**
   * Check if service is healthy
   */
  getHealth() {
    return {
      status: 'OK',
      userCount: this.users.length,
      timestamp: new Date()
    };
  }
}

module.exports = UserService;
