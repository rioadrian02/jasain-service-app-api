import prisma from "../../config/prisma.js";

class ProviderRepository {
    async addProvider({ userId, businessName, description, address, latitude, longitude, serviceRadiusKm, operatingHoursStart, operatingHoursEnd }) {
        const id = await prisma.provider.create({
            data: {
                userId,
                businessName,
                description,
                address,
                latitude,
                longitude,
                serviceRadiusKm,
                operatingHoursStart,
                operatingHoursEnd
            },
            select : {
                id: true
            }
        });

        return id;
    }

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

    async updateProvider(id, { businessName, description, address, latitude, longitude, serviceRadiusKm, operatingHoursStart, operatingHoursEnd, isOpen }) {
        return await prisma.provider.update({
            where: {
                id
            },
            data: {
                businessName,
                description,
                address,
                latitude,
                longitude,
                serviceRadiusKm,
                operatingHoursStart,
                operatingHoursEnd,
                isOpen
            }
        });
    }
}

export default ProviderRepository;