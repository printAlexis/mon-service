/**
 * Entity class representing a User
 */
class User {
  constructor(id, name, email, createdAt = new Date()) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = createdAt;
  }

  /**
   * Convert user to JSON object
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      createdAt: this.createdAt
    };
  }

  /**
   * Validate user data
   */
  validate() {
    if (!this.name || this.name.trim() === '') {
      throw new Error('Name is required');
    }
    if (!this.email || !this.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      throw new Error('Valid email is required');
    }
    return true;
  }
}

module.exports = User;
