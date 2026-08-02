import prisma from "../config/prisma.js"
import jwt from 'jsonwebtoken'

export const protectedRoute = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: "Unauthorized, token tidak ditemukan" });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.userId) {
      return res.status(401).json({ message: "Unauthorized, token tidak cocok dengan user" })
    }

    const user = await prisma.users.findUnique({ where: { id: decoded.userId } })
    if (!user) {
      return res.status(401).json({ message: "Unauthorized, admin not found" })
    }
    req.user = { id: user.id, email: user.email, name: user.name, role:user.role }
    next()
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized, token tidak valid" })
  }
}