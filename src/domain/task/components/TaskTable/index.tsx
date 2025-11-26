import { Edit, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Task, TaskStatus } from "@/domain/task/schemas/task.schema";
import { TaskStatusLabels } from "@/domain/task/schemas/task.schema";
import type { TaskTableColumn, TaskTableRow } from "./useTaskTable";

interface TaskTableProps {
  rows: TaskTableRow[];
  hideColumns?: TaskTableColumn[];
  selectedTaskIds: number[];
  onToggleSelection: (taskId: number) => void;
  onSelectAll: (taskIds: number[]) => void;
  onClearSelection: () => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
}

const statusVariants: Record<TaskStatus, "default" | "secondary" | "outline"> = {
  todo: "outline",
  in_progress: "secondary",
  done: "default",
};

export function TaskTable({
  rows,
  hideColumns = [],
  selectedTaskIds,
  onToggleSelection,
  onSelectAll,
  onClearSelection,
  onEdit,
  onDelete,
}: TaskTableProps) {
  const allSelected = rows.length > 0 && selectedTaskIds.length === rows.length;
  const showProjectColumn = !hideColumns.includes("projectName");
  const columnCount = showProjectColumn ? 8 : 7;

  const handleSelectAllChange = (checked: boolean | "indeterminate") => {
    if (checked === true) {
      onSelectAll(rows.map((r) => r.task.id));
    } else {
      onClearSelection();
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">
            <Checkbox checked={allSelected} onCheckedChange={handleSelectAllChange} />
          </TableHead>
          <TableHead className="w-20">ID</TableHead>
          <TableHead>タスク名</TableHead>
          {showProjectColumn && <TableHead className="w-32">プロジェクト</TableHead>}
          <TableHead className="w-28">ステータス</TableHead>
          <TableHead className="w-40">担当者</TableHead>
          <TableHead className="w-40">作成日時</TableHead>
          <TableHead className="w-28">操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableRow>
            <TableCell colSpan={columnCount} className="text-center text-muted-foreground">
              タスクがありません
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row) => (
            <TableRow key={row.task.id}>
              <TableCell>
                <Checkbox
                  checked={selectedTaskIds.includes(row.task.id)}
                  onCheckedChange={() => onToggleSelection(row.task.id)}
                />
              </TableCell>
              <TableCell>{row.task.id}</TableCell>
              <TableCell>{row.task.name}</TableCell>
              {showProjectColumn && <TableCell>{row.project.name}</TableCell>}
              <TableCell>
                <Badge variant={statusVariants[row.task.status]}>{TaskStatusLabels[row.task.status]}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {row.assignees.map((user) => (
                    <Badge key={user.id} variant="outline">
                      {user.name}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>{row.task.created_at}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" onClick={() => onEdit(row.task)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => onDelete(row.task.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
