import * as React from 'react'

import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'link' | 'outline'

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant
}

const base =
	'inline-flex cursor-pointer text-base items-center justify-center gap-2 transition ' +
	'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
	'disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<ButtonVariant, string> = {
	primary:
		'bg-[var(--btn-primary-bg)] font-semibold hover:opacity-90 focus-visible:ring-black',
	link: 'text-[var(--btn-link-text)]',

	outline:
		'border rounded-2xl border-[#B4B4B4] text-[var(--btn-outline-text)] hover:bg-gray-50 focus-visible:ring-gray-400'
}

export const Button = React.memo(
	React.forwardRef<HTMLButtonElement, ButtonProps>(
		(
			{
				variant = 'primary',
				className,
				disabled,
				type = 'button',
				children,
				...props
			},
			ref
		) => {
			return (
				<button
					ref={ref}
					type={type}
					className={cn(base, variants[variant], className)}
					disabled={disabled}
					{...props}
				>
					<span>{children}</span>
				</button>
			)
		}
	)
)

Button.displayName = 'Button'
