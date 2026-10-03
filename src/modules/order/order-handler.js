import OrderRepository from "./order-repository.js";
import ProviderRepository from "../provider/provider-repository.js";
import generateOrderNumber from "../../utils/generateOrderNumber.js";
import NotFoundError from "../../exceptions/NotFoundError";
import { response } from "express";
import InvariantError from "../../exceptions/InvariantError.js";

class OrderHandler {
    constructor() {
        this._orderRepository = new OrderRepository();
        this._providerRepository = new ProviderRepository();

        this.postOrder = this.postOrder.bind(this);
        this.getMyOrders = this.getMyOrders.bind(this);
    }

    async getMyOrders(req, res, next) {
        try {
            const customerId = req.user.id;

            const orders = await this._orderRepository.getOrdersByCustomer(customerId);

            return response(res, 200, "", orders);

        } catch(error) {
            next(error);
        }
    }

    async postOrder(req, res, next) {
        try {
            const customerId = req.user.id;

            const { providerId, serviceId, orderType, scheduleAt, address, latitude, longitude, quantity, notes } = req.validated;

            const provider = await this._providerRepository.findById(providerId);

            if(!provider) {
                throw new NotFoundError("Provider not found")
            }

            if(!provider.isApproved) {
                throw new InvariantError("This provider is not yet approved");
            }

            if(!provider.isOpen) {
                throw new InvariantError("This provider is currently closed");
            }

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