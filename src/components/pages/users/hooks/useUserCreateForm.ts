import { useForm } from "@tanstack/react-form";
import { useEffect } from "react";

import { useCreateUser } from "@/domain/user";

type Params = {
	isOpen: boolean;
	onClose: () => void;
};

export function useUserCreateForm({ isOpen, onClose }: Params) {
	const { createUser, isSubmitting, lastError } = useCreateUser();

	const form = useForm({
		defaultValues: {
			name: "",
		},
		onSubmit: ({ value }) => {
			createUser({ name: value.name });
			form.reset();
			onClose();
		},
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		e.stopPropagation();
		form.handleSubmit();
	};

	// モーダルが開いたときにフォームをリセット
	useEffect(() => {
		if (isOpen) {
			form.reset();
		}
	}, [isOpen, form]);

	return {
		form,
		handleSubmit,
		isSubmitting,
		lastError,
	};
}
