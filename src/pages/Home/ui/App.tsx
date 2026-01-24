import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import { useFilterStore } from '@/shared/store/useFilterStore'

import { Button } from './Button'
import { ConfirmationDialog } from './ConfirmationDialog'
import { FilterModal } from './FilterModal'

export const App = () => {
	const { t } = useTranslation('filter')
	const [filterModalActive, setFilterModalActive] = useState<boolean>(false)
	const [confirmDialogActive, setConfirmDialogActive] = useState<boolean>(false)
	const [pendingFilters, setPendingFilters] = useState<SearchRequestFilter>([])

	const { selectedFilters, setSelectedFilters } = useFilterStore()

	console.log(pendingFilters, 'pendingFilters')

	const handleFilterApply = useCallback((filters: SearchRequestFilter) => {
		setPendingFilters(filters)
		setFilterModalActive(false)
		setConfirmDialogActive(true)
	}, [])

	const handleConfirm = useCallback(() => {
		setSelectedFilters(pendingFilters)
		setConfirmDialogActive(false)
		setPendingFilters([])
	}, [pendingFilters, setSelectedFilters])

	const handleClearFilters = useCallback(() => {
		setSelectedFilters([])
	}, [setSelectedFilters])

	return (
		<section className="w-full min-h-dvh flex flex-col items-center justify-center gap-8 p-8">
			<h1 className="text-2xl mb-5 lg:text-6xl xl:md-12 text-gray-600">
				{t('pageTitle')}
			</h1>

			<div className="flex gap-4">
				<Button
					onClick={() => setFilterModalActive(true)}
					className="text-base rounded-2xl px-[40px] py-[15px] lg:px-[70px] lg:py-[20px] text-[var(--btn-primary-text)]"
					variant="primary"
				>
					{t('openFilter')}
				</Button>
			</div>

			<div className="w-full max-w-4xl">
				<h2 className="text-base lg:text-2xl font-semibold mb-4">
					{t('selectedFilters')}:
				</h2>
				<pre className="bg-gray-100 p-4 rounded-lg overflow-auto max-h-96">
					{JSON.stringify(selectedFilters, null, 2)}
				</pre>
			</div>

			<FilterModal
				active={filterModalActive}
				setActive={setFilterModalActive}
				onApply={handleFilterApply}
				onClear={handleClearFilters}
			/>

			<ConfirmationDialog
				active={confirmDialogActive}
				setActive={setConfirmDialogActive}
				onConfirm={handleConfirm}
			/>
		</section>
	)
}
