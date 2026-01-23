import type { FC, ReactNode } from 'react'

import { cn } from '@/lib/cn'

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5'

export type TitleProps = {
	as?: HeadingLevel
	className?: string
	children: ReactNode
}

const base = 'text-[var(--main-text-color)] font-medium'

const headingComponents: Record<HeadingLevel, HeadingLevel> = {
	h1: 'h1',
	h2: 'h2',
	h3: 'h3',
	h4: 'h4',
	h5: 'h5'
}

export const Title: FC<TitleProps> = ({ as = 'h2', className, children }) => {
	const Tag = headingComponents[as]

	return <Tag className={cn(className, base)}>{children}</Tag>
}
