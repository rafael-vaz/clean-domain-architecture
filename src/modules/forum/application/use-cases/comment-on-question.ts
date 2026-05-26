import { QuestionsRepository } from '@/modules/forum/domain/repositories/questions-repository'
import { UniqueEntityID } from '@/modules/shared/domain/entities/unique-entity-id'
import { QuestionComment } from '@/modules/forum/domain/entities/question-comment'
import { QuestionCommentsRepository } from '@/modules/forum/domain/repositories/question-comments-repository'
import { Either, left, right } from '@/modules/shared/application/result'
import { ResourceNotFoundError } from '@/modules/shared/domain/errors/resource-not-found-error'

interface CommentOnQuestionUseCaseRequest {
  authorId: string
  questionId: string
  content: string
}

type CommentOnQuestionUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    questionComment: QuestionComment
  }
>

export class CommentOnQuestionUseCase {
  constructor(
    private questionsRepository: QuestionsRepository,
    private questionCommentsRepository: QuestionCommentsRepository,
  ) {}

  async execute({
    authorId,
    questionId,
    content,
  }: CommentOnQuestionUseCaseRequest): Promise<CommentOnQuestionUseCaseResponse> {
    const question = await this.questionsRepository.findById(questionId)

    if (!question) {
      return left(new ResourceNotFoundError())
    }

    const questionComment = QuestionComment.create({
      authorId: new UniqueEntityID(authorId),
      questionId: new UniqueEntityID(questionId),
      content,
    })

    await this.questionCommentsRepository.create(questionComment)

    return right({
      questionComment,
    })
  }
}
