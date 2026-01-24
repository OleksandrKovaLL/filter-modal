import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { X } from 'lucide-react'

import { useFilterData } from '@/hooks/useFilterData.ts'
import { FilterType } from '@/shared/api/types/Filter/FilterType'
import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'
import { useFilterStore } from '@/shared/store/useFilterStore'

import { Button } from './Button'
import { Checkbox } from './Checkbox'
import { Modal } from './Modal'
import { Title } from './Title'

interface FilterModalProps {
	active: boolean
	setActive: (active: boolean) => void
	onApply: (filters: SearchRequestFilter) => void
	onClear: (emptyArray: []) => void
}

export const FilterModal = ({
	active,
	setActive,
	onApply,
	onClear
}: FilterModalProps) => {
	const { t } = useTranslation('filter')
	const { data: filterItems, isLoading } = useFilterData()
	const { selectedFilters } = useFilterStore()

	// Local state to track temporary selections (before Apply is clicked)
	const [tempSelections, setTempSelections] = useState<
		Map<string, Set<string>>
	>(new Map())

	// Initialize tempSelections from selectedFilters when modal opens or selectedFilters change
	useEffect(() => {
		if (active) {
			const selections = new Map<string, Set<string>>()
			selectedFilters.forEach(filter => {
				selections.set(filter.id, new Set(filter.optionsIds))
			})
			setTempSelections(selections)
		}
	}, [active, selectedFilters])

	const handleCheckboxChange = useCallback(
		(filterId: string, optionId: string, checked: boolean) => {
			setTempSelections(prev => {
				const newSelections = new Map(prev)
				const filterSelections =
					newSelections.get(filterId) || new Set<string>()

				if (checked) {
					filterSelections.add(optionId)
				} else {
					filterSelections.delete(optionId)
				}

				if (filterSelections.size > 0) {
					newSelections.set(filterId, filterSelections)
				} else {
					newSelections.delete(filterId)
				}

				return newSelections
			})
		},
		[]
	)

	const handleApply = useCallback(() => {
		// Convert tempSelections to SearchRequestFilter format
		const filters: SearchRequestFilter = Array.from(tempSelections.entries())
			.map(([id, optionsIds]) => ({
				id,
				type: FilterType.OPTION,
				optionsIds: Array.from(optionsIds)
			}))
			.filter(filter => filter.optionsIds.length > 0)

		onApply(filters)
	}, [tempSelections, onApply])

	const isOptionChecked = useCallback(
		(filterId: string, optionId: string): boolean => {
			return tempSelections.get(filterId)?.has(optionId) || false
		},
		[tempSelections]
	)

	const handleClose = useCallback(() => {
		setActive(false)
	}, [setActive])

	const handleClear = useCallback(() => {
		onClear([])
	}, [onClear])

	return (
		<Modal
			active={active}
			setActive={setActive}
		>
			<div className="flex flex-col h-full max-h-[90vh] xl:w-[1280px] w-screen items-center gap-6 px-6">
				{/* Header - fixed at top */}
				<div className="flex-shrink-0 w-full flex justify-between items-center">
					<div></div>
					<Title
						as="h2"
						className="text-2xl lg:text-4xl text-center"
					>
						{t('title')}
					</Title>
					<X
						className="cursor-pointer"
						onClick={handleClose}
					/>
				</div>
				{/* Scrollable content area */}
				<div className="flex-1 md:w-full min-w-0 overflow-y-auto">
					<hr className="border-[#B4B4B4] border mb-9" />
					{isLoading ? (
						<div className="text-center">Loading...</div>
					) : (
						<div className="flex flex-col">
							{filterItems?.map(filterItem => (
								<div
									key={filterItem.id}
									className="flex flex-col gap-3"
								>
									<Title
										as="h3"
										className="text-lg md:text-2xl font-semibold"
									>
										{t(`filter.categories.${filterItem.id}`, filterItem.name)}
									</Title>
									<div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4">
										{filterItem.options.map(option => (
											<Checkbox
												key={option.id}
												label={t(`filter.options.${option.id}`, option.name)}
												checked={isOptionChecked(filterItem.id, option.id)}
												onChange={e =>
													handleCheckboxChange(
														filterItem.id,
														option.id,
														e.target.checked
													)
												}
											/>
										))}
									</div>
									<hr className="my-8 border-[#B4B4B4] border" />
								</div>
							))}
						</div>
					)}
				</div>

				<div className="flex flex-shrink-0 flex-col md:flex-row gap-8 lg:gap-10 px-8 pb-5 md:w-full items-center justify-between">
					<div></div>
					<Button
						variant="primary"
						onClick={handleApply}
						className="px-[60px] py-[15px] rounded-2xl text-base xl:px-[70px] xl:py-[20px] text-[var(--btn-primary-text)]"
					>
						{t('apply')}
					</Button>
					<Button
						variant="link"
						onClick={handleClear}
						className="border-b"
					>
						{t('clearAll')}
					</Button>
				</div>
			</div>
		</Modal>
	)
}
