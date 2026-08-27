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
}


export default AuthenticationRepository;