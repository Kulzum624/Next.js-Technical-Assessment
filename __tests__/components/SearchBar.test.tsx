import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from '@/components/SearchBar'

describe('SearchBar', () => {
  it('should render search input', () => {
    render(<SearchBar value="" onChange={jest.fn()} />)
    expect(screen.getByLabelText('Search contacts')).toBeInTheDocument()
  })

  it('should call onChange when typing', async () => {
    const handleChange = jest.fn()

    function TestWrapper() {
      const [val, setVal] = useState('')
      return <SearchBar value={val} onChange={(v) => { setVal(v); handleChange(v) }} />
    }

    // Import useStateMock equivalent or just use React useState if available in environment
    // Since this is a test environment, we rely on the component using the hook.
    // However, importing useState here:
    const React = require('react')
    const { useState } = React

    render(<TestWrapper />)

    const input = screen.getByLabelText('Search contacts')
    await userEvent.type(input, 'test')

    expect(handleChange).toHaveBeenCalledTimes(4)
    expect(handleChange).toHaveBeenLastCalledWith('test')
  })

  it('should display the value', () => {
    render(<SearchBar value="John" onChange={jest.fn()} />)
    expect(screen.getByLabelText('Search contacts')).toHaveValue('John')
  })
})


