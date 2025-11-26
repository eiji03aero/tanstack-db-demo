import { useProjectDetailForm } from "@/components/pages/project-detail/hooks/useProjectDetailForm";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Project } from "@/domain/project";
import { ProjectUserSelect } from "@/domain/project";

interface ProjectDetailFormProps {
  project: Project;
}

export function ProjectDetailForm({ project }: ProjectDetailFormProps) {
  const { form, handleSubmit, isSubmitting, lastError } = useProjectDetailForm({
    project,
  });

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          {lastError && (
            <Alert variant="destructive" className="mb-4">
              <AlertTitle>エラー</AlertTitle>
              <AlertDescription>{lastError.message}</AlertDescription>
            </Alert>
          )}
          <div className="grid gap-4">
            <div className="grid gap-2">
              <form.Field name="name">
                {(field) => (
                  <>
                    <Label htmlFor="project-name">プロジェクト名</Label>
                    <div className="flex gap-2">
                      <Input
                        id="project-name"
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        disabled={isSubmitting}
                        className="flex-1"
                      />
                      <form.Subscribe
                        selector={(state) => ({
                          name: state.values.name,
                          isDirty: state.isDirty,
                        })}
                      >
                        {({ name, isDirty }) => (
                          <Button type="submit" disabled={!name.trim() || !isDirty || isSubmitting}>
                            {isSubmitting ? "保存中..." : "保存"}
                          </Button>
                        )}
                      </form.Subscribe>
                    </div>
                  </>
                )}
              </form.Field>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="project-assign">アサインユーザー</Label>
              <ProjectUserSelect projectId={project.id} />
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
