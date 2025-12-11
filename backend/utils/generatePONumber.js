import PurchaseOrder from "../models/PurchaseOrder.js";

export const generatePONumber = async () => {
    const count = await PurchaseOrder.countDocuments();
    const nextNumber = count + 1;
    const formatted = String(nextNumber).padStart(5, "0");
    return `PO-${formatted}`;
};
