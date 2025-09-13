import { pool } from '../db.js';


export const getUsers =   async (req, res) => {
    const rows  = await pool.query('SELECT * FROM users');
    res.json(rows);
};

export const CreateUser =async (req, res) => {
    const { id } = req.params;
    const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
     if (rows.length === 0) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.send(rows[0]);
};

export const PostUser=  async (req, res) => {
   try {
     const data = req.body;
    const {rows} = await pool.query
    ('INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *', [
    data.name, data.email]);
    return res.json(rows [0]);
   } catch (error) {
    console.error(error);

    if (error.code === '23505') {
        return res.status(409).json({ message: 'El correo electrónico ya está en uso' });
    }
    return res.status(500).json({ message: error.message });
   }
};

export const DeleteUser=  async (req, res) => {
    const { id } = req.params;
    const { rowCount } = await pool.query(
        'DELETE FROM users WHERE id = $1 RETURNING *', [id]
    ); 
    if (rowCount === 0) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    return res.sendStatus(204);
};

export const UpdateUser = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    const rows = await pool.query('UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING *', [
        data.name,
        data.email,
        id
    ]);
    return res.json(rows[0]);
};