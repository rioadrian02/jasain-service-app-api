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

    async addService(categoryId, name, description, price) {
        const service = await prisma.service.create({
            data: {
                categoryId,
                name,
                description,
                price
            },
            select: {
                id: true
            }
        });

        return service;
    }
}

export default ServiceRepository;