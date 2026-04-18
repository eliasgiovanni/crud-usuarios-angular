const UserModel = require('../models/user.model');

const UserController = {
  getUsers: (req, res) => {
    const users = UserModel.findAll();
    res.json(users);
  },

  createUser: (req, res) => {
    const { name, email, role } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Nome e email são obrigatórios.' });
    }
    const newUser = UserModel.create({ name, email, role });
    res.status(201).json(newUser);
  },

  updateUser: (req, res) => {
    const id = parseInt(req.params.id);
    const updatedUser = UserModel.update(id, req.body);
    
    if (!updatedUser) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }
    res.json(updatedUser);
  },

  deleteUser: (req, res) => {
    const id = parseInt(req.params.id);
    const success = UserModel.delete(id);
    
    if (!success) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }
    res.status(204).send();
  }
};


module.exports = UserController;