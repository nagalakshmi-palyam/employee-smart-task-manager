export interface Task {
    id: string;
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate: string;
}

export enum TaskStatus {
    PENDING = "Pending",
    COMPLETED = "Completed",
}

export enum TaskPriority {
    LOW = "Low",
    MEDIUM = "Medium",
    HIGH = "High",
}

// Filter options for task list view
export enum TaskFilterOption {
    ALL = "All",
    PENDING = "Pending",
    COMPLETED = "Completed",
}

export function validateTaskTitle(title: string): string {
    if (title.trim().length < 3) {
        return "Title must contain at least 3 characters";
    }
    return "";
}
