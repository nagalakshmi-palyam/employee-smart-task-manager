"use client";

import { TaskFilterOption } from "@/types/task";

interface TaskFilterProps {
    selectedFilter: TaskFilterOption;
    onFilterChange: (filter: TaskFilterOption) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

export default function TaskFilter({
    selectedFilter,
    onFilterChange,
    searchQuery,
    onSearchChange,
}: TaskFilterProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:flex-1">
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400"
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by title or description..."
                    aria-label="Search tasks by title or description"
                    className="w-full rounded-lg border border-gray-200/80 bg-white py-2 pr-3 pl-9 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
            </div>

            <div className="flex flex-wrap gap-3 sm:shrink-0">
                {Object.values(TaskFilterOption).map((filter) => (
                    <button
                        key={filter}
                        type="button"
                        onClick={() => onFilterChange(filter)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${selectedFilter === filter
                            ? "bg-blue-600 text-white shadow-xs"
                            : "border border-gray-200/80 bg-white text-gray-600 hover:bg-gray-50"
                            }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>
        </div>
    );
}