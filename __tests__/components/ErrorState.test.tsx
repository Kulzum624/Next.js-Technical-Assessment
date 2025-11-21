import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ErrorState from '@/components/ErrorState'

describe('ErrorState', () => {
  it('should render error message', () => {
    render(<ErrorState message="Test error" onRetry={jest.fn()} />)

    expect(screen.getByText('Error')).toBeInTheDocument()
    expect(screen.getByText('Test error')).toBeInTheDocument()
  })

  it('should call onRetry when retry button is clicked', async () => {
    const handleRetry = jest.fn()
    render(<ErrorState message="Test error" onRetry={handleRetry} />)

    await userEvent.click(screen.getByRole('button', { name: /retry/i }))

    expect(handleRetry).toHaveBeenCalled()
  })
})


