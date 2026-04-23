/**
 * Controller class for User routes
 */
class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  /**
   * GET / - Health check
   */
  getHealth(req, res) {
    try {
      const health = this.userService.getHealth();
      res.status(200).json(health);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /users - Get all users
   */
  getAllUsers(req, res) {
    try {
      const users = this.userService.getAllUsers();
      res.status(200).json(users.map(user => user.toJSON()));
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * GET /users/:id - Get user by id
   */
  getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = this.userService.getUserById(parseInt(id));
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json(user.toJSON());
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  /**
   * POST /users - Create a new user
   */
  createUser(req, res) {
    try {
      const { name, email } = req.body;
      if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
      }
      const user = this.userService.createUser(name, email);
      res.status(201).json(user.toJSON());
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  /**
   * PUT /users/:id - Update a user
   */
  updateUser(req, res) {
    try {
      const { id } = req.params;
      const { name, email } = req.body;
      const user = this.userService.updateUser(parseInt(id), name, email);
      res.status(200).json(user.toJSON());
    } catch (error) {
      res.status(error.message === 'User not found' ? 404 : 400).json({ error: error.message });
    }
  }

  /**
   * DELETE /users/:id - Delete a user
   */
  deleteUser(req, res) {
    try {
      const { id } = req.params;
      this.userService.deleteUser(parseInt(id));
      res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      res.status(error.message === 'User not found' ? 404 : 500).json({ error: error.message });
    }
  }
}

module.exports = UserController;
