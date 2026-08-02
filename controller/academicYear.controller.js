import prisma from "../config/prisma.js";

export const createAcademicYear = async (req, res) => {
  try {
    const {name, isActive} = req.body
    if (!name) {
      return res.status(400).json({
        messsage:"Semua field harus diisi"
      })
    }

    const academicYear = await prisma.academicYear.create({
      data: { name },
      select: { id: true, name: true, createdAt: true, isActive: true },
    });
    return res.status(201).json({ message: 'Tahun ajaran berhasil dibuat', academicYear });
  } catch (error) {
    console.error('Create error:', error);
    return res.status(500).json({ message: "Internal server error" })
  }
}

export const editAcademicYear = async (req, res) => {
  try {
    const {id}=req.params
    const {name, isActive} = req.body
    if (!name) {
      return res.status(400).json({
        messsage:"Semua field harus diisi"
      })
    }
    const existingYear = await prisma.academicYear.findUnique({ where: { id } });
    if (!existingYear) {
      return res.status(404).json({ message: 'Tahun ajaran tidak ditemukan' });
    }
    const academicYear = await prisma.academicYear.update({
      where: { id },
      data: { name, isActive },
      select: { id: true, name: true, createdAt: true, isActive: true },
    });
    if (academicYear) {
      return res.status(201).json({ message: 'Tahun ajaran berhasil diupdate', academicYear });
    } else {
      return res.status(404).json({ message: 'Tahun ajaran tidak ditemukan' });
    }
  } catch (error) {
    console.error("Edit error:", error);
    return res.status(500).json({ message: "Internal server error" })
  }
}

// getbyid
// getall
// delete