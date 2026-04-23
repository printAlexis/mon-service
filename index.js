const express = require('express');
const UserService = require('./src/services/UserService');
const UserController = require('./src/controllers/UserController');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(express.json());

// Initialize services and controllers
const userService = new UserService();
const userController = new UserController(userService);

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to mon-service API' });
});

app.get('/health', (req, res) => userController.getHealth(req, res));

// User routes
app.get('/users', (req, res) => userController.getAllUsers(req, res));
app.get('/users/:id', (req, res) => userController.getUserById(req, res));
app.post('/users', (req, res) => userController.createUser(req, res));
app.put('/users/:id', (req, res) => userController.updateUser(req, res));
app.delete('/users/:id', (req, res) => userController.deleteUser(req, res));

// Error handling
app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// Start server only when running this file directly.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;