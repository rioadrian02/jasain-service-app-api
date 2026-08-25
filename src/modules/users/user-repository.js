import prisma from "../../config/prisma.js";
import bcrypt from 'bcrypt';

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

    async verifyUserCredential(email, password) { 
        const user = await prisma.user.findFirst({
            where:{
                email
            },
        });

         if(!user) {
            return null;
        }

        const { id, role, password: hashedPassword } = user;

        const isPasswordMatch = await bcrypt.compare(password, hashedPassword);

        if(!isPasswordMatch) {
            return null;
        }

        return { 
            id,
            role
        };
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