import prisma from '../../config/prisma.js';

class ServiceRepository {
    async getServices(categoryId = null) {
        if(categoryId) {
            return await prisma.service.findMany({
                where: {
                    categoryId
                }
            });
        }

        return await prisma.service.findMany();
    }
}

export default ServiceRepository;