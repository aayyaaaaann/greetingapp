import '@testing-library/jest-dom'
import { vi } from 'vitest'

vi.mock('../animations', () => ({
  runRandomAnimation: vi.fn(),
  stopAllAnimations: vi.fn(),
}))
