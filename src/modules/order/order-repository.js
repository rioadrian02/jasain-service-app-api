import prisma from "../../config/prisma"

class OrderRepository {
    async getOrdersByCustomer(customerId) {
        return await prisma.order.findMany({
            where: {
                customerId
            },
            include: {
                provider: {
                    select: {
                        id: true,
                        businessName: true
                    }
                },
                provider: {
                    select: {
                        id: true, 
                        name: true,
                        unit: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
    }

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