import prisma from "../../config/prisma.js";

class ProviderRepository {
    async findById(id) {
        return await prisma.provider.findFirst({
            where: {
                id
            }
        });
    }
}

export default ProviderRepository;