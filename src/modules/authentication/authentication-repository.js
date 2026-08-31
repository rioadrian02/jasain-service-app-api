import prisma from "../../config/prisma.js";

class AuthenticationRepository {
    async addRefreshToken(token, userId) {
        await prisma.authentication.upsert({
            where: {
                userId
            },
            update: {
                token
            },
            create: {
                token,
                userId
            }
        });
    }

    async checkAvailabilityToken(token) {
        return await prisma.authentication.findFirst({
            where: {
                token
            },
            select: {
                token: true
            }
        });
    }

    async deleteRefreshToken(token) {
        await prisma.authentication.delete({
            where: {
                token
            }
        });
    }
}


export default AuthenticationRepository;