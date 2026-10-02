import { nanoid } from "nanoid";

function generateOrderNumber() {
    return `ORDR-${nanoid(10)}`;
}

export default generateOrderNumber;