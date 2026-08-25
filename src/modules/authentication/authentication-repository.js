import prisma from "../../config/prisma.js";

class AuthenticationRepository {
    async addRefreshToken(token, userId) {
        await prisma.authentication.create({
            data: {
                token,
                userId
            }
        });
    }
}


export default AuthenticationRepository;