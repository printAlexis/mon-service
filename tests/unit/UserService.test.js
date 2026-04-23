const UserService = require('../../src/services/UserService');
const User = require('../../src/entities/User');

describe('UserService', () => {
  let userService;

  beforeEach(() => {
    userService = new UserService();
  });

  describe('createUser', () => {
    test('should create a new user', () => {
      const user = userService.createUser('John Doe', 'john@example.com');
      expect(user).toBeInstanceOf(User);
      expect(user.id).toBe(1);
      expect(user.name).toBe('John Doe');
      expect(user.email).toBe('john@example.com');
    });

    test('should increment user id', () => {
      const user1 = userService.createUser('John Doe', 'john@example.com');
      const user2 = userService.createUser('Jane Doe', 'jane@example.com');
      expect(user1.id).toBe(1);
      expect(user2.id).toBe(2);
    });

    test('should throw error if user data is invalid', () => {
      expect(() => {
        userService.createUser('', 'john@example.com');
      }).toThrow('Name is required');

      expect(() => {
        userService.createUser('John Doe', 'invalid-email');
      }).toThrow('Valid email is required');
    });

    test('should add user to users array', () => {
      userService.createUser('John Doe', 'john@example.com');
      expect(userService.users).toHaveLength(1);
    });
  });

  describe('getAllUsers', () => {
    test('should return empty array initially', () => {
      expect(userService.getAllUsers()).toEqual([]);
    });

    test('should return all created users', () => {
      userService.createUser('John Doe', 'john@example.com');
      userService.createUser('Jane Doe', 'jane@example.com');
      const users = userService.getAllUsers();
      expect(users).toHaveLength(2);
      expect(users[0].name).toBe('John Doe');
      expect(users[1].name).toBe('Jane Doe');
    });
  });

  describe('getUserById', () => {
    test('should return user by id', () => {
      const createdUser = userService.createUser('John Doe', 'john@example.com');
      const foundUser = userService.getUserById(1);
      expect(foundUser).toEqual(createdUser);
    });

    test('should return undefined if user not found', () => {
      const foundUser = userService.getUserById(999);
      expect(foundUser).toBeUndefined();
    });
  });

  describe('getUserByEmail', () => {
    test('should return user by email', () => {
      const createdUser = userService.createUser('John Doe', 'john@example.com');
      const foundUser = userService.getUserByEmail('john@example.com');
      expect(foundUser).toEqual(createdUser);
    });

    test('should return undefined if email not found', () => {
      const foundUser = userService.getUserByEmail('notfound@example.com');
      expect(foundUser).toBeUndefined();
    });
  });

  describe('updateUser', () => {
    test('should update user name and email', () => {
      userService.createUser('John Doe', 'john@example.com');
      const updatedUser = userService.updateUser(1, 'Jane Doe', 'jane@example.com');
      expect(updatedUser.name).toBe('Jane Doe');
      expect(updatedUser.email).toBe('jane@example.com');
    });

    test('should throw error if user not found', () => {
      expect(() => {
        userService.updateUser(999, 'Jane Doe', 'jane@example.com');
      }).toThrow('User not found');
    });

    test('should throw error if update data is invalid', () => {
      userService.createUser('John Doe', 'john@example.com');
      expect(() => {
        userService.updateUser(1, '', 'john@example.com');
      }).toThrow('Name is required');
    });
  });

  describe('deleteUser', () => {
    test('should delete a user', () => {
      userService.createUser('John Doe', 'john@example.com');
      expect(userService.users).toHaveLength(1);
      userService.deleteUser(1);
      expect(userService.users).toHaveLength(0);
    });

    test('should throw error if user not found', () => {
      expect(() => {
        userService.deleteUser(999);
      }).toThrow('User not found');
    });

    test('should return true on success', () => {
      userService.createUser('John Doe', 'john@example.com');
      const result = userService.deleteUser(1);
      expect(result).toBe(true);
    });
  });

  describe('getHealth', () => {
    test('should return health status', () => {
      const health = userService.getHealth();
      expect(health.status).toBe('OK');
      expect(health.userCount).toBe(0);
      expect(health.timestamp).toBeDefined();
    });

    test('should return correct user count', () => {
      userService.createUser('John Doe', 'john@example.com');
      userService.createUser('Jane Doe', 'jane@example.com');
      const health = userService.getHealth();
      expect(health.userCount).toBe(2);
    });
  });
});
