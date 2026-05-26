import { faker } from '@faker-js/faker'

import { UniqueEntityID } from '@/modules/shared/domain/entities/unique-entity-id'
import { Answer, AnswerProps } from '@/modules/forum/domain/entities/answer'

export function makeAnswer(
  override: Partial<AnswerProps> = {},
  id?: UniqueEntityID,
) {
  const answer = Answer.create(
    {
      authorId: new UniqueEntityID(),
      questionId: new UniqueEntityID(),
      content: faker.lorem.text(),
      ...override,
    },
    id,
  )

  return answer
}
