import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Faq } from './Faq'

test('starts with only the first question open', () => {
  const { container } = render(<Faq />)

  const questions = [...container.querySelectorAll('details')]

  expect(questions.map((question) => question.open)).toEqual([true, false, false, false])
  expect(screen.getByText('¿Qué recursos puedo monitorear?')).toBeInTheDocument()
})
