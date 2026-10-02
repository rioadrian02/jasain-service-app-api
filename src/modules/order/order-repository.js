import prisma from "../../config/prisma"

class OrderRepository {
    async findProviderServiceDetail(providerId, serviceId) {
        return await prisma.providerService.findFirst({
            where: {
                providerId,
                serviceId,
                isActive: true,
                provider: {
                    isApproved: true,
                    isOpen: true
                }
            },
            include: {
                service: {
                    include: {
                        category
                    }
                }
            }
        });
    }

    async createOrder(data) {
        return await prisma.order.create({
            data
        });
    }
}

export default OrderRepository;