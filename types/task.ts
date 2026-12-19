"use client"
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

//To filter all the tasks
export enum TaskFilterOption {
    ALL = "All",
    PENDING = "Pending",
    COMPLETED = "Completed",
}

const newTask: Task = {
    id: crypto.randomUUID(),
    title: "Practice React",
    description: "Learn useState",
    priority: TaskPriority.HIGH,
    status: TaskStatus.PENDING,
    dueDate: "",
};


