import prisma from "../../config/prisma.js";

class UserRepository {
    async findById(id) {
        const user = await prisma.user.findFirst({
            where:{
                id
            }
        });

        return user;
    }

    async verifyEmail(email) {
        const user = await prisma.user.findFirst({
            where:{
                email
            }
        });

        return user;
    }
}

export default UserRepository;