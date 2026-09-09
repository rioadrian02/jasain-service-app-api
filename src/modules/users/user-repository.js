import prisma from "../../config/prisma.js";
import bcrypt from 'bcrypt';

class UserRepository {
    async getUsers() {
        const user = await prisma.user.findMany({
            omit: {
                password: true,
            }
        });

        return user;
    }

    async findById(id) {
        const user = await prisma.user.findFirst({
            where:{
                id
            },
            omit: {
                password: true,
            }
        });

        return user;
    }

    async verifyEmail(email, excludeId = null) {
        const user = await prisma.user.findFirst({
            where: {
                email,
                ...(excludeId && { id: { not: excludeId } })
            },
            select: { id: true }
        });

        return user;
    }

    async verifyUserCredential(email, password) { 
        const user = await prisma.user.findFirst({
            where:{
                email
            },
        });

         if(!user) {
            return null;
        }

        const { id, role, password: hashedPassword, tokenVersion } = user;

        const isPasswordMatch = await bcrypt.compare(password, hashedPassword);

        if(!isPasswordMatch) {
            return null;
        }

        return { 
            id,
            role,
            tokenVersion
        };
    }

    async createUser({ name, email, phone, password, role, address }) {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                phone,
                password,
                role,
                address
            },
            select: {
                id: true,
                name: true,
                email: true
            }
        });
        return user;
    }

    async revokeUserTokens(userId) {
        await prisma.user.update({
            where: {
                id: userId
            },
            data: {
                tokenVersion: {
                    increment: 1
                }
            }
        });
    }

    async updateUser(id, name, email, phone, password, role, address, isActive) {
        return await prisma.user.update({
            where: {
                id
            },
            data: {
                name,
                email,
                phone,
                password,
                role,
                address,
                isActive
            },
            omit: {
            password: true,
        }
        });
    }

    async deleteUser(id) {
        await prisma.user.delete({
            where: {
                id
            }
        });
    }

    async verifyServicesExist(serviceIds) {
        const services = await prisma.service.findMany({
            where: {
                id: { in: serviceIds }
            },
            select: { id: true }
        });

        return services.map((service) => service.id);
    }

    async createProviderUser({ name, email, phone, password, address, businessName, description, services }) {
        return await prisma.$transaction(async (tx) => {
            const user = await tx.user.create({
                data: {
                    name,
                    email,
                    phone,
                    password,
                    role: "provider",
                    address: address ?? null,
                },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    role: true,
                    address: true,
                }
            });

            const provider = await tx.provider.create({
                data: {
                    userId: user.id,
                    businessName,
                    description: description ?? null,
                }
            });

            const providerServices = await Promise.all(
                services.map((service) =>
                    tx.providerService.create({
                        data: {
                            providerId: provider.id,
                            serviceId: service.serviceId,
                            price: service.price,
                        }
                    })
                )
            );

            return { user, provider, providerServices };
        });
    }
}

export default UserRepository;