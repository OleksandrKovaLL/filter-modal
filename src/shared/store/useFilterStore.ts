import { create } from 'zustand'

import { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

interface FilterStore {
	selectedFilters: SearchRequestFilter
	setSelectedFilters: (filters: SearchRequestFilter) => void
}

export const useFilterStore = create<FilterStore>(set => ({
	selectedFilters: [],
	setSelectedFilters: filters => set({ selectedFilters: filters })
}))
