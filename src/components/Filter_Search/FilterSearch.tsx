import React, { useState, useRef, useEffect } from 'react'
import { FaSearch, FaTimes, FaFilter, FaChevronDown } from 'react-icons/fa'
import styles from './FilterSearch.module.css'
import { createPortal } from 'react-dom'
import { Bi } from '../../i18n/bi'
import { attr } from '../../i18n/translate'

export type FilterFieldOption = {
  key: string
  label: string
}

interface FilterSearchProps {
  searchQuery: string
  onSearchChange: (val: string) => void
  placeholder?: string
  filterFields?: FilterFieldOption[]
  selectedFieldKeys?: string[]
  onToggleField?: (key: string, checked: boolean) => void
  onSelectAllFields?: (selectAll: boolean) => void
  isActive?: boolean
  suggestions?: string[]
  onSuggestionClick?: (val: string) => void
  onClearFilters?: () => void
}

const FilterSearch: React.FC<FilterSearchProps> = ({
  searchQuery,
  onSearchChange,
  placeholder = 'Search...',
  filterFields = [],
  selectedFieldKeys = [],
  onToggleField,
  onSelectAllFields,
  isActive = false,
  suggestions = [],
  onSuggestionClick,
  onClearFilters,
}) => {
  const [showFilterDropdown, setShowFilterDropdown] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const filterRef = useRef<HTMLDivElement>(null)
  const searchWrapperRef = useRef<HTMLDivElement>(null)
  const positionRafRef = useRef<number | null>(null)

  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 })

  useEffect(() => {
    const updatePosition = () => {
      let nextCoords: typeof coords | null = null
      if (showFilterDropdown && filterRef.current) {
        const rect = filterRef.current.getBoundingClientRect()
        nextCoords = { top: rect.bottom + 6, left: rect.left, width: 280 }
      }
      if (showSuggestions && searchWrapperRef.current) {
        const rect = searchWrapperRef.current.getBoundingClientRect()
        nextCoords = { top: rect.bottom + 6, left: rect.left, width: rect.width }
      }
      if (nextCoords) {
        setCoords((prev) => {
          const unchanged =
            prev.top === nextCoords!.top &&
            prev.left === nextCoords!.left &&
            prev.width === nextCoords!.width
          return unchanged ? prev : nextCoords!
        })
      }
    }
    const schedulePositionUpdate = () => {
      if (positionRafRef.current !== null) return
      positionRafRef.current = requestAnimationFrame(() => {
        positionRafRef.current = null
        updatePosition()
      })
    }

    if (showFilterDropdown || showSuggestions) {
      updatePosition()
      window.addEventListener('resize', schedulePositionUpdate)
      window.addEventListener('scroll', schedulePositionUpdate, { capture: true, passive: true })
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (filterRef.current && !filterRef.current.contains(target) && !target.closest('[data-portal]')) {
        setShowFilterDropdown(false)
      }
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(target) && !target.closest('[data-portal]')) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      if (positionRafRef.current !== null) {
        cancelAnimationFrame(positionRafRef.current)
        positionRafRef.current = null
      }
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('resize', schedulePositionUpdate)
      window.removeEventListener('scroll', schedulePositionUpdate, true)
    }
  }, [showFilterDropdown, showSuggestions])

  const hasFilter = filterFields.length > 0
  const allFieldsSelected =
    filterFields.length > 0 && filterFields.every((f) => selectedFieldKeys.includes(f.key))

  return (
    <div className={styles.container}>
      <div className={styles.searchWrapper} ref={searchWrapperRef}>
        <div className={styles.searchIcon} aria-hidden>
          <FaSearch />
        </div>
        <input
          type="text"
          className={styles.searchInput}
          value={searchQuery}
          onChange={(e) => {
            onSearchChange(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => setShowSuggestions(true)}
          placeholder={placeholder}
          aria-label={placeholder}
        />
        {searchQuery && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => {
              onSearchChange('')
              setShowSuggestions(false)
            }}
            title={attr("Clear search")}
            aria-label="Clear search"
          >
            <FaTimes />
          </button>
        )}

        {searchQuery.length >= 2 && showSuggestions && suggestions.length > 0 &&
          createPortal(
            <div
              data-portal="true"
              className={styles.suggestionsDropdown}
              style={{
                position: 'fixed',
                top: coords.top,
                left: coords.left,
                width: coords.width,
                zIndex: 2000000,
              }}
            >
              {suggestions.map((item, idx) => (
                <div
                  key={idx}
                  className={styles.suggestionItem}
                  onClick={() => {
                    onSuggestionClick?.(item)
                    onSearchChange(item)
                    setShowSuggestions(false)
                  }}
                >
                  <Bi>{item}</Bi>
                </div>
              ))}
            </div>,
            document.body,
          )}
      </div>

      {hasFilter && (
        <>
          <div className={styles.divider} />
          <div className={styles.filterWrapper} ref={filterRef}>
            <button
              type="button"
              className={`${styles.filterButton} ${isActive ? styles.filterActive : ''}`}
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              aria-expanded={showFilterDropdown}
              aria-haspopup="menu"
            >
              {isActive && onClearFilters && (
                <span
                  className={styles.clearFilterBtn}
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation()
                    onClearFilters()
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      e.stopPropagation()
                      onClearFilters()
                    }
                  }}
                  title={attr("Clear filters")}
                  aria-label="Clear filters"
                >
                  <FaTimes size={10} />
                </span>
              )}
              <FaFilter />
              <span><Bi>Filter</Bi></span>
              <FaChevronDown
                className={`${styles.chevron} ${showFilterDropdown ? styles.chevronRotate : ''}`}
              />
            </button>

            {showFilterDropdown &&
              createPortal(
                <div
                  data-portal="true"
                  className={styles.filterDropdown}
                  style={{
                    position: 'fixed',
                    top: coords.top,
                    left: coords.left,
                    width: coords.width,
                    zIndex: 2000000,
                  }}
                  role="menu"
                >
                  <div className={styles.filterDropdownHeader}><Bi>Search fields</Bi></div>
                  <div className={styles.filterCheckboxList}>
                    <label className={`${styles.filterCheckboxItem} ${styles.selectAllRow}`}>
                      <input
                        type="checkbox"
                        checked={allFieldsSelected}
                        ref={(el) => {
                          if (el) {
                            el.indeterminate =
                              selectedFieldKeys.length > 0 && !allFieldsSelected
                          }
                        }}
                        onChange={() => onSelectAllFields?.(!allFieldsSelected)}
                      />
                      <span><Bi>Select All</Bi></span>
                    </label>
                    {filterFields.map((field) => (
                      <label key={field.key} className={styles.filterCheckboxItem}>
                        <input
                          type="checkbox"
                          checked={selectedFieldKeys.includes(field.key)}
                          onChange={(e) => onToggleField?.(field.key, e.target.checked)}
                        />
                        <span><Bi>{field.label}</Bi></span>
                      </label>
                    ))}
                  </div>
                </div>,
                document.body,
              )}
          </div>
        </>
      )}
    </div>
  )
}

export default FilterSearch
