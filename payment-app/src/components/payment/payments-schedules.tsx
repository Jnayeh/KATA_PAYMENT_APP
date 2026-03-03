import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {api} from "../../services/api-service.ts";
import ScheduleRow from "./schedule-row.tsx";

interface PaymentSchedulesProps {
    orderId?: string
}

const PaymentSchedules = ({orderId}: PaymentSchedulesProps) => {
    const queryClient = useQueryClient();
    const markAsPaidMutation = useMutation({
        mutationFn: (scheduleId: number) => api.markAsPaid(scheduleId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['orders']});
            queryClient.invalidateQueries({queryKey: ['schedules', orderId]});
        },
    });

    const {data: schedules = [], isLoading, error} = useQuery({
        queryKey: ['schedules', orderId],
        queryFn: () => api.getPaymentSchedules(Number(orderId)),
        enabled: !!orderId,
    });
    if (isLoading) {
        return (<p className="text-center  py-8">Loading schedules</p>)
    }

    if (error) {
        return (
            <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <p className="text-red-700">{(error as Error).message}</p>
            </div>
        );
    }
    return <>
        {schedules.length === 0 ? (
            <p className="text-center  py-8">No payment schedules found</p>
        ) : (
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 dark:bg-zinc-700">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Installment</th>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Due
                            Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Amount</th>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Fee</th>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Payment
                            Option
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium  uppercase tracking-wider">Actions</th>
                    </tr>
                    </thead>
                    <tbody className="bg-foreground divide-y divide-gray-200">
                    {schedules.map((schedule) => (
                        <ScheduleRow
                            key={schedule.id}
                            schedule={schedule}
                            onMarkAsPaid={markAsPaidMutation.mutate}
                            isPending={markAsPaidMutation.isPending}
                        />
                    ))}
                    </tbody>
                </table>
            </div>
        )
        }
    </>;
}
export default PaymentSchedules;