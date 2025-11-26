import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useUserCreateForm } from "@/components/pages/users/hooks/useUserCreateForm";

interface UserCreateModalProps {
	open: boolean;
	onClose: () => void;
}

export function UserCreateModal({
	open,
	onClose,
}: UserCreateModalProps) {
	const { form, handleSubmit, isSubmitting, lastError } = useUserCreateForm({
		isOpen: open,
		onClose,
	});

	return (
		<Dialog open={open} onOpenChange={() => onClose()}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>新規ユーザー作成</DialogTitle>
					<DialogDescription>
						新しいユーザーの名前を入力してください。
					</DialogDescription>
				</DialogHeader>
				<form onSubmit={handleSubmit}>
					{lastError && (
						<Alert variant="destructive" className="mb-4">
							<AlertTitle>エラー</AlertTitle>
							<AlertDescription>{lastError.message}</AlertDescription>
						</Alert>
					)}
					<div className="grid gap-4 py-4">
						<div className="grid gap-2">
							<form.Field name="name">
								{(field) => (
									<>
										<Label htmlFor="name">ユーザー名</Label>
										<Input
											id="name"
											value={field.state.value}
											onChange={(e) => field.handleChange(e.target.value)}
											onBlur={field.handleBlur}
											placeholder="ユーザー名を入力"
											disabled={isSubmitting}
										/>
									</>
								)}
							</form.Field>
						</div>
					</div>
					<DialogFooter>
						<Button
							type="button"
							variant="outline"
							onClick={() => onClose()}
							disabled={isSubmitting}
						>
							キャンセル
						</Button>
						<form.Subscribe selector={(state) => state.values.name}>
							{(name) => (
								<Button
									type="submit"
									disabled={!name.trim() || isSubmitting}
								>
									{isSubmitting ? "作成中..." : "作成"}
								</Button>
							)}
						</form.Subscribe>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
