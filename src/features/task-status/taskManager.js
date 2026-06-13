const TaskStatuses = {
    TODO: 'TODO',
    PROG: "In Progress",
    DONE: 'DONE'
};

let tasks = [
    {
        id: 1,
        title: "Lập một Repository trên GitHub",
        status: TaskStatuses.TODO
    },
    {
        id: 2,
        title: "Thiết kế wireframe cho ứng dụng",
        status: TaskStatuses.TODO
    }
]

function UpdateTaskStatus(taskId, newstat) {
    if (!Object.values(TaskStatuses).includes(newstat)) {
        console.error(`Error: Trạng thái "${newstat}" không hợp lệ. Vui lòng chọn trạng thái khác.`);
        return;
    }

    const task = tasks.find(t => t.id === taskId);
    if (!task) {
        console.error(`Error: Không tìm thấy công việc với ID ${taskId}.`);
        return;
    }

    task.status = newstat;
    console.log(`Công việc "${task.title}" đã được cập nhật trạng thái thành "${newstat}".`);
}

UpdateTaskStatus(1, TaskStatuses.PROG);
UpdateTaskStatus(2, 'INVALID');