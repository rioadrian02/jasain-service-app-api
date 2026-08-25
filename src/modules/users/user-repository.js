import prisma from "../../config/prisma.js";

class UserRepository {
    async findById(id) {
        const user = await prisma.user.findFirst({
            where:{
                id
            },
            omit: {
                password: true,
            }
        });

        return user;
    }

    async verifyEmail(email) {
        const user = await prisma.user.findFirst({
            where:{
                email
            },
            select: {
                id: true
            }
        });

        return user;
    }

    async createUser({ name, email, phone, password, role, address }) {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                phone,
                password,
                role,
                address
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        });
        return user;
    }
}

export default UserRepository;