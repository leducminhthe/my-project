import React, { useMemo, useRef, useState } from 'react'
import { Table, Input } from 'antd'
import type { ColumnsType, ColumnType, TableProps } from 'antd/es/table'
import type { FilterConfirmProps } from 'antd/es/table/interface'
import { SearchOutlined } from '@ant-design/icons'
import type { InputRef } from 'antd'

type Order = 'ascend' | 'descend'
type Key = string | number

export type DataTableProps<T extends object> = {
  data: T[]
  columns?: ColumnsType<T>
  searchableColumns?: (keyof T)[]
  globalSearch?: string
  globalSearchFields?: (keyof T)[]
  defaultSort?: { field: keyof T; order: Order }
  pageSize?: number
  scrollX?: number | true
  rowKey?: TableProps<T>['rowKey']
  tableProps?: Omit<TableProps<T>, 'columns' | 'dataSource' | 'pagination' | 'rowKey'>
}

function isNumberLike(v: any) {
  return typeof v === 'number' || (!isNaN(Number(v)) && v !== '' && v !== null)
}

export default function DataTable<T extends Record<string, any>>(props: DataTableProps<T>) {
  const {
    data,
    columns,
    searchableColumns = [],
    globalSearch,
    globalSearchFields,
    defaultSort,
    pageSize = 8,
    scrollX = 800,
    rowKey,
    tableProps
  } = props

  // column-search state
  const [searchText, setSearchText] = useState<Record<string, string>>({})
  const searchInput = useRef<InputRef>(null)

  // Tạo columns tự động nếu không truyền
  const autoColumns: ColumnsType<T> = useMemo(() => {
    if (columns && columns.length) return columns

    const sample = data?.[0] ?? {}
    const keys = Object.keys(sample) as (keyof T)[]

    return keys.map((key) => {
      const title = String(key)
      const dataIndex = String(key) as Key

      const col: ColumnType<T> = {
        key: String(key),
        dataIndex,
        title: title.charAt(0).toUpperCase() + title.slice(1),
        sorter: (a: T, b: T) => {
          const av = a[key], bv = b[key]
          if (isNumberLike(av) && isNumberLike(bv)) return Number(av) - Number(bv)
          return String(av ?? '').localeCompare(String(bv ?? ''), undefined, { sensitivity: 'base' })
        },
        ...(defaultSort && defaultSort.field === key
          ? { defaultSortOrder: defaultSort.order }
          : {}),
        ...(searchableColumns?.includes(key)
          ? getColumnSearchProps<T>({ dataIndex: String(key), searchText, setSearchText, searchInput })
          : {}),
        render: (val: any) => {
          if (val === null || val === undefined) return ''
          if (Array.isArray(val) || typeof val === 'object') return JSON.stringify(val)
          return String(val)
        }
      }
      return col
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, columns, JSON.stringify(searchText), defaultSort?.field, defaultSort?.order, searchableColumns?.join('|')])

  // Global search xử lý ở dataSource
  const filteredData = useMemo(() => {
    const text = (globalSearch ?? '').toLowerCase()
    if (!text) return data

    const sample = data?.[0] ?? {}
    const keys = (globalSearchFields?.length ? globalSearchFields : (Object.keys(sample) as (keyof T)[]))

    return data.filter((row) =>
      keys.some((k) => String(row[k] ?? '').toLowerCase().includes(text))
    )
  }, [data, globalSearch, globalSearchFields])

  return (
    <Table<T>
      rowKey={rowKey ?? ('id' as any)}
      columns={autoColumns}
      dataSource={filteredData}
      pagination={{ pageSize, showSizeChanger: false }}
      scroll={{ x: scrollX }}
      {...tableProps}
    />
  )
}

/** Search theo từng cột (dropdown trong header) */
function getColumnSearchProps<T extends object>(args: {
  dataIndex: string
  searchText: Record<string, string>
  setSearchText: React.Dispatch<React.SetStateAction<Record<string, string>>>
  searchInput: React.MutableRefObject<InputRef | null>
}): ColumnType<T> {
  const { dataIndex, searchText, setSearchText, searchInput } = args

  const handleSearch = (selectedKeys: string[], confirm: (param?: FilterConfirmProps) => void) => {
    confirm()
  }

  const handleReset = (clearFilters?: () => void) => {
    if (clearFilters) clearFilters()
    setSearchText(prev => ({ ...prev, [dataIndex]: '' }))
  }

  return {
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
      <div style={{ padding: 8 }} onKeyDown={e => e.stopPropagation()}>
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0] as string}
          onChange={e => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys as string[], confirm)}
          style={{ marginBottom: 8, display: 'block' }}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <a onClick={() => handleSearch(selectedKeys as string[], confirm)}>Search</a>
          <a onClick={() => handleReset(clearFilters)}>Reset</a>
          <a onClick={() => { close() }}>Close</a>
        </div>
      </div>
    ),
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
    ),
    onFilter: (value, record: any) => {
      const v = String(record?.[dataIndex] ?? '').toLowerCase()
      return v.includes(String(value).toLowerCase())
    },
  }
}
