import { Task, TaskStatus } from "@/types/task";
interface TaskStatsProps {
    tasks: Task[];
}

export default function TaskStats({ tasks }: TaskStatsProps) {
    const total = tasks.length;
    const completed = tasks.filter(
        (task) => task.status === TaskStatus.COMPLETED
    ).length;
    const pending = tasks.filter(
        (task) => task.status === TaskStatus.PENDING
    ).length;
    const stats = [
        { label: "Total Tasks", count: total },
        { label: "Completed", count: completed },
        { label: "Pending", count: pending },
    ];
    return (<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
            <div
                key={stat.label}
                className="rounded-xl border bg-white p-5 shadow-sm"
            >
                <p className="text-sm text-gray-500">
                    {stat.label}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                    {stat.count}
                </h2>
            </div>
        ))}

    </div>);


}