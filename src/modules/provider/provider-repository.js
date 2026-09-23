import prisma from "../../config/prisma.js";

class ProviderRepository {
    async findById(id) {
        return await prisma.provider.findFirst({
            where: {
                id
            }
        });
    }

    async findByUserId(userId) {
    return await prisma.provider.findFirst({
        where: {
            userId
        }
    });
}
}

export default ProviderRepository;