import prisma from "../../config/prisma.js";

class CategoryRepository {
    async getCategories () {
        const categories = await prisma.category.findMany();

        return categories?? [];
    }

    async findById(id) {
        const category = await prisma.category.findFirst({
            where:{
                id
            }
        });

        return category;
    }

    async verifyCategory(name) {
        const category = await prisma.category.findFirst({
            where: {
                name
            },
            select: {
                id: true
            }
        });

        return category;
    }

    async addCategory(name, description, pricingType, fulfillmentType, comissionRate) {
        const category = await prisma.category.create({
            data: {
                name,
                description,
                pricingType,
                fulfillmentType,
                comissionRate
            },
            select: {
                id: true
            }
        });

        return category;
    }

    async editCategory(categoryId, name, description, isActive) {
        const category = await prisma.category.update({
            where: {
                id: categoryId,
            },
            data: {
                name,
                description,
                isActive
            }
        });

        return category;
    }

    async deleteCategory(categoryId) {
        await prisma.category.delete({
            where: {
                id: categoryId,
            },
            
        });
    }
}

export default CategoryRepository;