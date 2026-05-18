-- AddIndex
CREATE INDEX "ProjectMember_projectId_idx" ON "ProjectMember"("projectId");

-- AddIndex
CREATE INDEX "Task_projectId_status_idx" ON "Task"("projectId", "status");

-- AddIndex
CREATE INDEX "Task_projectId_dueDate_idx" ON "Task"("projectId", "dueDate");

-- AddIndex
CREATE INDEX "Task_assignedUserId_idx" ON "Task"("assignedUserId");

-- AddIndex
CREATE INDEX "TaskComment_taskId_createdAt_idx" ON "TaskComment"("taskId", "createdAt");

-- AddIndex
CREATE INDEX "ActivityLog_userId_createdAt_idx" ON "ActivityLog"("userId", "createdAt");
