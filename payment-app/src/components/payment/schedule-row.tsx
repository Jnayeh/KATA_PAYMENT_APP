import type {PaymentScheduleDTO} from "../../types";

export interface ScheduleRowProps {
    schedule: PaymentScheduleDTO;
    onMarkAsPaid: (scheduleId: number) => void;
    isPending: boolean;
}

const ScheduleRow = ({schedule, onMarkAsPaid, isPending}: ScheduleRowProps) => {
    const totalAmount = schedule.amount + (schedule.feeAmount || 0);

    return (
        <tr className={schedule.status === 'OVERDUE' ? 'bg-red-50' : ''}>
            <td className="px-6 py-4 whitespace-nowrap text-sm ">{schedule.installmentNumber}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm ">
                {new Date(schedule.dueDate).toLocaleDateString()}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm ">${schedule.amount?.toFixed(2)}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm ">${schedule.feeAmount?.toFixed(2)}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium ">${totalAmount.toFixed(2)}</td>
            <td className="px-6 py-4 whitespace-nowrap"> {schedule.status}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm ">
                {schedule.paymentOption?.replace(/_/g, ' ')}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
                {schedule.status === 'PENDING' && (
                    <button
                        onClick={() => onMarkAsPaid(schedule.id)}
                        disabled={isPending}
                        className="px-3 py-1 bg-green-600 text-white text-xs font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                        {isPending ? 'Processing...' : 'Mark as Paid'}
                    </button>
                )}
                {schedule.status === 'PAID' && schedule.paidAt && (
                    <span className="text-green-600 text-xs">
            Paid: {new Date(schedule.paidAt).toLocaleDateString()}
          </span>
                )}
            </td>
        </tr>
    );
};
export default ScheduleRow;