import { type FC, type MouseEvent, type ReactNode, useCallback } from 'react'

import { cn } from '@/lib/cn.ts'

export type ModalProps = {
	active: boolean
	setActive: (active: boolean) => void
	children: ReactNode
	className?: string
}

export const Modal: FC<ModalProps> = ({
	active,
	setActive,
	children,
	className
}) => {
	const handleBackdropClick = useCallback(() => {
		setActive(false)
	}, [setActive])

	const handleContentClick = useCallback((e: MouseEvent) => {
		e.stopPropagation()
	}, [])

	return (
		<div
			className={cn(
				'w-screen h-screen fixed flex justify-center items-center opacity-0 pointer-events-none ' +
					'transition duration-500 bg-[#1B1B1B4D]/30 backdrop-blur-sm',
				active
					? 'opacity-100 pointer-events-auto'
					: 'opacity-0 pointer-events-none',

				className
			)}
			onClick={handleBackdropClick}
		>
			<div
				className="p-5 rounded-2xl bg-[var(--btn-primary-text)]"
				onClick={handleContentClick}
			>
				{children}
			</div>
		</div>
	)
}
