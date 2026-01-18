const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// In-memory user store
const users = [];

// Helper for name validation
const hasNumbers = (str) => /\d/.test(str);

// Register Endpoint
app.post('/api/register', (req, res) => {
    const { nombre, apellidos, email, password, confirmPassword } = req.body;

    // 1. Validate names (no numbers)
    if (hasNumbers(nombre) || hasNumbers(apellidos)) {
        return res.status(400).json({ message: "El nombre y apellido no deben contener números." });
    }

    // 2. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Formato de correo electrónico inválido." });
    }

    // 3. Validate password matching
    if (password !== confirmPassword) {
        return res.status(400).json({ message: "Las contraseñas no coinciden." });
    }

    // 4. Check if user already exists
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: "El usuario ya está registrado." });
    }

    // Save user
    const newUser = { nombre, apellidos, email, password };
    users.push(newUser);

    console.log('Nuevo usuario registrado:', newUser);
    res.status(201).json({ message: "Registro exitoso", user: { nombre: newUser.nombre } });
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        console.log('Usuario logueado:', user.nombre);
        res.json({ message: "Login exitoso", user: { nombre: user.nombre } });
    } else {
        res.status(401).json({ message: "Credenciales inválidas" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
