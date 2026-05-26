import { AnswersRepository } from '@/modules/forum/domain/repositories/answers-repository'
import { UniqueEntityID } from '@/modules/shared/domain/entities/unique-entity-id'
import { AnswerComment } from '@/modules/forum/domain/entities/answer-comment'
import { AnswerCommentsRepository } from '@/modules/forum/domain/repositories/answer-comments-repository'
import { Either, left, right } from '@/modules/shared/application/result'
import { ResourceNotFoundError } from '@/modules/shared/domain/errors/resource-not-found-error'

interface CommentOnAnswerUseCaseRequest {
  authorId: string
  answerId: string
  content: string
}

type CommentOnAnswerUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    answerComment: AnswerComment
  }
>

export class CommentOnAnswerUseCase {
  constructor(
    private answersRepository: AnswersRepository,
    private answerCommentsRepository: AnswerCommentsRepository,
  ) {}

  async execute({
    authorId,
    answerId,
    content,
  }: CommentOnAnswerUseCaseRequest): Promise<CommentOnAnswerUseCaseResponse> {
    const answer = await this.answersRepository.findById(answerId)

    if (!answer) {
      return left(new ResourceNotFoundError())
    }

    const answerComment = AnswerComment.create({
      authorId: new UniqueEntityID(authorId),
      answerId: new UniqueEntityID(answerId),
      content,
    })

    await this.answerCommentsRepository.create(answerComment)

    return right({
      answerComment,
    })
  }
}
