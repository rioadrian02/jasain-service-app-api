import prisma from "../../config/prisma.js"

class OrderRepository {
    async getOrdersByCustomerId(customerId) {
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
                service: {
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

    async getOrdersByProviderId(providerId) {
        return await prisma.order.findMany({
            where: {
                providerId
            },
            include: {
                customer: {
                    select: { 
                        id: true, 
                        name: true 
                    }
                },
                service: {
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

    async findById(id) {
        return await prisma.order.findFirst({
            where: {
                id
            },
            include: {
                provider:{
                    select: {
                        id: true,
                        userId: true,
                        businessName: true
                    }
                },
                service: {
                    select: {
                        id: true,
                        name: true,
                        unit: true,
                    }
                },
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phone: true
                    }
                }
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
                        category: true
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