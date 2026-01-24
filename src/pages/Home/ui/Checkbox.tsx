import * as React from 'react'

import { cn } from '@/lib/cn'

type CheckboxProps = Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'type'
> & {
	label: string
}

export const Checkbox = React.memo(
	React.forwardRef<HTMLInputElement, CheckboxProps>(
		({ label, className, id, ...props }, ref) => {
			const generatedId = React.useId()
			const inputId = id ?? generatedId

			return (
				<label
					htmlFor={inputId}
					className="flex items-center gap-2 cursor-pointer"
				>
					<input
						ref={ref}
						id={inputId}
						type="checkbox"
						className={cn(
							'h-5 w-5 rounded-sm border-[2px] bg-[#ffffff] checked:bg-[var(--btn-primary-bg)] ' +
								'checked:border[var(--main-text-color)] appearance-none cursor-pointer',
							className
						)}
						{...props}
					/>
					<span className="text-sm md:text-xl">{label}</span>
				</label>
			)
		}
	)
)

Checkbox.displayName = 'Checkbox'
