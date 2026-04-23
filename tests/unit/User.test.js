const User = require('../../src/entities/User');

describe('User Entity', () => {
  describe('Constructor', () => {
    test('should create a user with valid data', () => {
      const user = new User(1, 'John Doe', 'john@example.com');
      expect(user.id).toBe(1);
      expect(user.name).toBe('John Doe');
      expect(user.email).toBe('john@example.com');
      expect(user.createdAt).toBeDefined();
    });

    test('should create a user with custom createdAt', () => {
      const date = new Date('2023-01-01');
      const user = new User(1, 'John Doe', 'john@example.com', date);
      expect(user.createdAt).toBe(date);
    });
  });

  describe('toJSON', () => {
    test('should convert user to JSON object', () => {
      const user = new User(1, 'John Doe', 'john@example.com');
      const json = user.toJSON();
      expect(json).toEqual({
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        createdAt: user.createdAt
      });
    });
  });

  describe('Validation', () => {
    test('should validate user with valid data', () => {
      const user = new User(1, 'John Doe', 'john@example.com');
      expect(user.validate()).toBe(true);
    });

    test('should throw error if name is empty', () => {
      const user = new User(1, '', 'john@example.com');
      expect(() => user.validate()).toThrow('Name is required');
    });

    test('should throw error if name is only whitespace', () => {
      const user = new User(1, '   ', 'john@example.com');
      expect(() => user.validate()).toThrow('Name is required');
    });

    test('should throw error if email is invalid', () => {
      const user = new User(1, 'John Doe', 'invalid-email');
      expect(() => user.validate()).toThrow('Valid email is required');
    });

    test('should throw error if email is missing', () => {
      const user = new User(1, 'John Doe', '');
      expect(() => user.validate()).toThrow('Valid email is required');
    });

    test('should accept valid emails', () => {
      const validEmails = [
        'john@example.com',
        'user.name@example.co.uk',
        'test+tag@domain.org'
      ];
      validEmails.forEach(email => {
        const user = new User(1, 'John Doe', email);
        expect(user.validate()).toBe(true);
      });
    });
  });
});
