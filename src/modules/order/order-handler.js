import OrderRepository from "./order-repository.js";
import generateOrderNumber from "../../utils/generateOrderNumber.js";
import NotFoundError from "../../exceptions/NotFoundError";
import { response } from "express";

class OrderHandler {
    constructor() {
        this._orderRepository = new OrderRepository();
        this.postOrder = this.postOrder.bind(this);
    }

    async postOrder(req, res, next) {
        try {
            const customerId = req.user.id;

            const { providerId, serviceId, orderType, scheduleAt, address, latitude, longitude, quantity, notes } = req.validated;

           const providerService = await this._orderRepository.findProviderServiceDetail(providerId, serviceId);

           if(!providerService) {
            throw new NotFoundError("This provider does not offer the selected service");
           }

           const { price, service } = providerService;
           const { category } = service;

           const unitPrice = Number(price);
           const totalPrice = quantity * unitPrice;
           const commissionRate = Number(category.commissionRate);
           const commissionAmount = totalPrice * (commissionRate / 100);
           const providerEarning = totalPrice - commissionAmount;

           const order = await this._orderRepository.createOrder({
            orderNumber: generateOrderNumber(),
            customerId,
            providerId,
            serviceId,
            notes,
            orderType,
            fulfillmentType: category.fulfillmentType,
            scheduleAt,
            address,
            latitude,
            longitude,
            quantity,
            unitPrice,
            totalPrice,
            commissionRate,
            commissionAmount,
            providerEarning,
           });

           return response(res, 201, "Order successfully created!", order);
        } catch(error) {
            next(error);
        }
    }
}

export default new OrderHandler();