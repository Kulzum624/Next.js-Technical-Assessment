import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskForm from '@/components/TaskForm'
import '@testing-library/jest-dom'

describe('TaskForm', () => {
  it('should render form fields', () => {
    render(<TaskForm onSubmit={jest.fn()} onCancel={jest.fn()} submitLabel="Create" />)

    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /create/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
  })

  it('should call onSubmit with form data', async () => {
    const handleSubmit = jest.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(<TaskForm onSubmit={handleSubmit} onCancel={jest.fn()} submitLabel="Create" />)

    await user.type(screen.getByLabelText(/title/i), 'Test Task')
    await user.type(screen.getByLabelText(/description/i), 'Test Description')
    await user.click(screen.getByRole('button', { name: /create/i }))

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith('Test Task', 'Test Description')
    })

    // Wait for the form to be reset to ensure all state updates (including finally block) are completed
    await waitFor(() => {
      expect(screen.getByLabelText(/title/i)).toHaveValue('')
    })

    // Also wait for submitting state to reset (prevents act warnings)
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /create/i })).toBeEnabled()
    })
  })

  it('should show error when title is empty', async () => {
    const handleSubmit = jest.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(<TaskForm onSubmit={handleSubmit} onCancel={jest.fn()} submitLabel="Create" />)

    await user.click(screen.getByRole('button', { name: /create/i }))

    expect(await screen.findByText('Title is required')).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('should call onCancel when cancel button is clicked', async () => {
    const handleCancel = jest.fn()
    const user = userEvent.setup()
    render(<TaskForm onSubmit={jest.fn()} onCancel={handleCancel} submitLabel="Create" />)

    await user.click(screen.getByRole('button', { name: /cancel/i }))

    expect(handleCancel).toHaveBeenCalled()
  })

  it('should populate initial values', () => {
    render(
      <TaskForm
        initialTitle="Initial Title"
        initialDescription="Initial Description"
        onSubmit={jest.fn()}
        onCancel={jest.fn()}
        submitLabel="Update"
      />
    )

    expect(screen.getByLabelText(/title/i)).toHaveValue('Initial Title')
    expect(screen.getByLabelText(/description/i)).toHaveValue('Initial Description')
  })
})


