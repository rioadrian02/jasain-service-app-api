import prisma from '../../config/prisma.js';

class ServiceRepository {
    async getServices() {
        const categories = await prisma.service.findMany();
        return categories;
    }

    async findById(serviceId) {
        const category = await prisma.service.findFirst({
                where: {
                    id: serviceId
                }
            });

        return category;
    }

    async findByCategoryId(categoryId) {
        return await prisma.service.findMany({
            where: {
                categoryId
            }
        });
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

    async editService(serviceId, categoryId, name, description, price, isActive) {
        const service = await prisma.service.update({
            where: {
                id: serviceId
            },
            data: {
                categoryId,
                name,
                description,
                price,
                isActive
            }
        });

        return service;
    }

    async deleteService(categoryId) {
        await prisma.service.delete({
            where: {
                id: categoryId
            }
        });
    }
}

export default ServiceRepository;