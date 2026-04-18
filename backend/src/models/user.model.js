
let users = [
  { id: 1, name: 'João Silva', email: 'joao@email.com', role: 'Admin' }
];
let nextId = 2;

const UserModel = {
  findAll: () => users,
  
  findById: (id) => users.find(u => u.id === id),
  
  create: (userData) => {
    const newUser = { id: nextId++, ...userData, role: userData.role || 'User' };
    users.push(newUser);
    return newUser;
  },
  
  update: (id, userData) => {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return null;
    users[index] = { ...users[index], ...userData };
    return users[index];
  },
  
  delete: (id) => {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return false;
    users.splice(index, 1);
    return true;
  }
};

module.exports = UserModel;