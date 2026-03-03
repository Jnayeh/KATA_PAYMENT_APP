const four_fee: string = import.meta.env.VITE_FOUR_INSTALLMENTS;
const three_fee: string = import.meta.env.VITE_THREE_INSTALLMENTS;
const bank_fee: string = import.meta.env.VITE_BANK_TRANSFER;
const installment_max: number = import.meta.env.VITE_INSTALLMENT_MAX;

export {bank_fee, three_fee, four_fee, installment_max}