import bcrypt from 'bcryptjs';
import prisma from '../config/prisma.js';
import jwt from 'jsonwebtoken';

const generateToken = (userId)=> {
  const token = jwt.sign({userId}, process.env.JWT_SECRET, {
    expiresIn: '7d'
  })
  return token
}
export const createUser = async (req, res)=> {
  try {
    const {name, email, password, role} = req.body
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        messsage:"Semua field harus diisi"
      })
    }
    const existingEmail = await prisma.users.findUnique({ where: { email } });
    if (existingEmail) {
      return res.status(400).json({ message: 'Email sudah digunakan' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.users.create({
      data: { email, password: hashedPassword, name, role },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
    return res.status(201).json({ message: 'User berhasil dibuat', user });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
 
    if (!email || !password ) {
      return res.status(400).json({ message: 'Email dan password wajib diisi' });
    }
 
    const user = await prisma.users.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Email tidak terdaftar' });
    }
 
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: 'Password salah' });
    }
 
    const token = generateToken(user.id);
 
    return res.status(200).json({ message: 'Login berhasil', token, user:{
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    } });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

export const logout = async (req, res) => {
  try {
    return res.status(200).json({message: "Logout successfully"})
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({ message: "Internal server error" })
  }
}