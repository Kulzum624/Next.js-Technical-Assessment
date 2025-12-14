import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ContactRow from '@/components/ContactRow'
import { Contact } from '@/types'

const mockContact: Contact = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1-123-456-7890',
  company: 'Acme Corp',
  createdAt: '2024-01-01T00:00:00Z',
}

describe('ContactRow', () => {
  it('should render contact information', () => {
    render(
      <table>
        <tbody>
          <ContactRow contact={mockContact} isSelected={false} onSelect={jest.fn()} />
        </tbody>
      </table>
    )

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('john@example.com')).toBeInTheDocument()
    expect(screen.getByText('+1-123-456-7890')).toBeInTheDocument()
    expect(screen.getByText('Acme Corp')).toBeInTheDocument()
  })

  it('should call onSelect when clicked', async () => {
    const handleSelect = jest.fn()
    render(
      <table>
        <tbody>
          <ContactRow contact={mockContact} isSelected={false} onSelect={handleSelect} />
        </tbody>
      </table>
    )

    const row = screen.getByRole('row', { name: /John Doe/i })
    await userEvent.click(row)

    expect(handleSelect).toHaveBeenCalledWith(mockContact)
  })

  it('should call onSelect when Enter is pressed', async () => {
    const handleSelect = jest.fn()
    render(
      <table>
        <tbody>
          <ContactRow contact={mockContact} isSelected={false} onSelect={handleSelect} />
        </tbody>
      </table>
    )

    const row = screen.getByRole('row', { name: /John Doe/i })
    await userEvent.type(row, '{Enter}')

    expect(handleSelect).toHaveBeenCalledWith(mockContact)
  })

  it('should apply selected styling when isSelected is true', () => {
    const { container } = render(
      <table>
        <tbody>
          <ContactRow contact={mockContact} isSelected={true} onSelect={jest.fn()} />
        </tbody>
      </table>
    )

    const row = container.querySelector('tr')
    expect(row).toHaveClass('bg-blue-200')
  })
})


