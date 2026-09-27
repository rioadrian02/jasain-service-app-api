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

    async findNearbyProvidersByService(serviceId, customerLat, customerLong) {
        const providers = await prisma.$queryRaw`
        SELECT 
            p.id,
            p.business_name AS "businessName",
            p.address,
            p.latitude,
            p.longitude,
            p.rating_average AS "ratingAverage",
            p.rating_count AS "ratingCount",
            ps.price,
            (
                6371 * acos(
                    cos(radians(${customerLat})) * cos(radians(p.latitude)) *
                    cos(radians(p.longitude) - radians(${customerLng})) +
                    sin(radians(${customerLat})) * sin(radians(p.latitude))
                )
            ) AS "distanceKm"
        FROM providers p
        INNER JOIN provider_services ps ON ps.provider_id = p.id
        WHERE 
            ps.service_id = ${serviceId}
            AND ps.is_active = true
            AND p.is_approved = true
            AND p.is_open = true
        HAVING (
            6371 * acos(
                cos(radians(${customerLat})) * cos(radians(p.latitude)) *
                cos(radians(p.longitude) - radians(${customerLng})) +
                sin(radians(${customerLat})) * sin(radians(p.latitude))
            )
        ) <= p.service_radius_km
        ORDER BY "distanceKm" ASC
        `;

        return providers;
    }
}

export default ProviderRepository;