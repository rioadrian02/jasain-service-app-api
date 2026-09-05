import prisma from "../../config/prisma.js";

class ProviderServicesRepository{
    async addProviderService(providerId, serviceId, price) {
        return await prisma.providerService.create({
            data:{
                providerId,
                serviceId,
                price
            }
        });
    }
}

export default ProviderServicesRepository;