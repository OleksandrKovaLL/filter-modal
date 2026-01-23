import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from './Button'
import { Modal } from './Modal'
import { Title } from './Title'

interface ConfirmationDialogProps {
	active: boolean
	setActive: (active: boolean) => void
	onConfirm: () => void
	title?: string
	message?: string
}

export const ConfirmationDialog = ({
	active,
	setActive,
	onConfirm,
	title
}: ConfirmationDialogProps) => {
	const { t } = useTranslation('filter')

	const handleCancel = useCallback(() => {
		setActive(false)
	}, [setActive])

	return (
		<Modal
			active={active}
			setActive={setActive}
		>
			<div className="flex flex-col items-center gap-6 w-[1280px]">
				<Title
					as="h2"
					className="text-4xl font-semibold"
				>
					{title || t('confirmTitle')}
				</Title>

				<div className="flex gap-3 justify-end pt-30 pb-8">
					<Button
						variant="outline"
						onClick={handleCancel}
						className="rounded-2xl px-[70px] py-[20px] text-[var(--btn-outline-text)] text-base"
					>
						{t('cancel')}
					</Button>
					<Button
						variant="primary"
						onClick={onConfirm}
						className="rounded-2xl px-[70px] py-[20px] text-[var(--btn-outline-text)] text-base"
					>
						{t('confirm')}
					</Button>
				</div>
			</div>
		</Modal>
	)
}
