import { useQuery } from '@tanstack/react-query'

import { FilterChooseOption } from '@/shared/api/types/Filter'

import { FilterItem } from '../shared/api/types/Filter/FilterItem.ts'
import { FilterType } from '../shared/api/types/Filter/FilterType.ts'

interface FilterOptionResponse {
	id: string
	name: string
	description?: string
}

interface FilterGroupResponse {
	id: string
	name: string
	description?: string
	type: string
	options: FilterOptionResponse[]
}

interface FilterDataResponse {
	filterItems: FilterGroupResponse[]
}

const fetchFilterData = async (): Promise<FilterItem[]> => {
	const response = await fetch(`${import.meta.env.BASE_URL}filterData.json`)
	if (!response.ok) {
		throw new Error('Failed to fetch filter data')
	}
	const data: FilterDataResponse = await response.json()

	// Transform the response to an array of FilterItem
	const filterItems: FilterItem[] = data.filterItems.map(filterGroup => {
		const options: FilterChooseOption[] = filterGroup.options.map(option => ({
			id: option.id,
			name: option.name
		}))

		return {
			id: filterGroup.id,
			name: filterGroup.name,
			type: FilterType.OPTION,
			options
		}
	})

	return filterItems
}

export const useFilterData = () => {
	return useQuery({
		queryKey: ['filterData'],
		queryFn: fetchFilterData
	})
}
