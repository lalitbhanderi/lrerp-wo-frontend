import { Form, Input } from 'antd'
import React, { useCallback, useEffect, useState } from 'react'
import { debounce } from 'lodash'

interface CommonSearchProps {
  apiCall: (page: number, limit: number, searchTerm: string) => void
  title: string
}

const CommonSearch: React.FC<CommonSearchProps> = ({ apiCall, title }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const debouncedSearch = useCallback(
    debounce((query: string) => {
      apiCall(0, 100, query || '')
    }, 1000),
    [apiCall]
  )

  return (
    <Form.Item label="Search">
      <Input
        placeholder={`Search ${title}...`}
        onChange={e => {
          debouncedSearch(e.target.value)
          setSearchTerm(e.target.value)
        }}
        value={searchTerm}
      />
    </Form.Item>
  )
}

export default CommonSearch
