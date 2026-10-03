const TRANSITIONS = {
    pending: ['accepted', 'rejected', 'cancelled', 'expired'],
    accepted: ['on_the_way', 'cancelled'],
    on_the_way: ['in_progress'],
    in_progress: {
        pickup_delivery: ['delivered'],
        on_site: ['completed']
    },
    delivered: ['completed'],
};

function canTransition(currentStatus, nextStatus, fulfillmentType) {
    const allowed = TRANSITIONS[currentStatus];

    if(!allowed) {
        return false;
    }

    if(Array.isArray(allowed)) {
        return allowed.includes(nextStatus);
    }

    return allowed[fulfillmentType]?.includes(nextStatus) ?? false;
}

export { canTransition };