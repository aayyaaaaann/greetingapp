import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Greeting App', () => {
  it('should display label "Enter Your Name"', () => {
    render(<App />)
    expect(screen.getByText('Enter Your Name')).toBeInTheDocument()
  })

  it('should have text input with placeholder "Type your name here"', () => {
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('placeholder', 'Type your name here')
  })

  it('should have Greet button', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: /greet/i })).toBeInTheDocument()
  })

  it('should display greeting with entered name when Greet is clicked', async () => {
    const user = await userEvent.setup()
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    const button = screen.getByRole('button', { name: /greet/i })

    await user.type(input, 'Punith')
    await user.click(button)

    const greeting = await screen.findByTestId('greeting-message')
    expect(greeting).toBeInTheDocument()
    expect(greeting).toHaveTextContent('Hello, Punith!')
  })

  it('should display greeting below the button in DOM', async () => {
    const user = await userEvent.setup()
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    const button = screen.getByRole('button', { name: /greet/i })

    await user.type(input, 'Test')
    await user.click(button)

    const greeting = await screen.findByTestId('greeting-message')
    expect(greeting).toBeInTheDocument()
    const container = button.parentElement
    const buttonIndex = Array.from(container.children).indexOf(button)
    const greetingIndex = Array.from(container.children).indexOf(greeting)
    expect(greetingIndex).toBeGreaterThan(buttonIndex)
  })

  it('should display "Hello!" when name is empty and Greet is clicked', async () => {
    const user = await userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button', { name: /greet/i })

    await user.click(button)

    const greeting = await screen.findByTestId('greeting-message')
    expect(greeting).toBeInTheDocument()
    expect(greeting).toHaveTextContent('Hello!')
  })

  it('should trim whitespace from name', async () => {
    const user = await userEvent.setup()
    render(<App />)
    const input = screen.getByPlaceholderText('Type your name here')
    const button = screen.getByRole('button', { name: /greet/i })

    await user.type(input, '  Punith  ')
    await user.click(button)

    const greeting = await screen.findByTestId('greeting-message')
    expect(greeting).toHaveTextContent('Hello, Punith!')
  })
})
