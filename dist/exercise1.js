"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getPendingAndProgressTasks(tasks) {
    return tasks.filter((task) => task.status != "finalizada");
}
//# sourceMappingURL=exercise1.js.map