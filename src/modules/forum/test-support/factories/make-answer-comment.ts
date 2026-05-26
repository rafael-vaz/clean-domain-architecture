import { faker } from '@faker-js/faker'

import { UniqueEntityID } from '@/modules/shared/domain/entities/unique-entity-id'

import {
  AnswerComment,
  AnswerCommentProps,
} from '@/modules/forum/domain/entities/answer-comment'

export function makeAnswerComment(
  override: Partial<AnswerCommentProps> = {},
  id?: UniqueEntityID,
) {
  const answer = AnswerComment.create(
    {
      authorId: new UniqueEntityID(),
      answerId: new UniqueEntityID(),
      content: faker.lorem.text(),
      ...override,
    },
    id,
  )

  return answer
}
