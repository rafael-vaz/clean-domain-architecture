import { Question } from '@/modules/forum/domain/entities/question'
import { QuestionsRepository } from '@/modules/forum/domain/repositories/questions-repository'
import { UniqueEntityID } from '@/modules/shared/domain/entities/unique-entity-id'
import { Either, right } from '@/modules/shared/application/result'
import { QuestionAttachment } from '@/modules/forum/domain/entities/question-attachment'
import { QuestionAttachmentList } from '@/modules/forum/domain/entities/question-attachment-list'

interface CreateQuestionUseCaseRequest {
  authorId: string
  title: string
  content: string
  attachmentsIds: string[]
}

type CreateQuestionUseCaseResponse = Either<
  null,
  {
    question: Question
  }
>

export class CreateQuestionUseCase {
  constructor(private questionsRepository: QuestionsRepository) {}

  async execute({
    authorId,
    title,
    content,
    attachmentsIds,
  }: CreateQuestionUseCaseRequest): Promise<CreateQuestionUseCaseResponse> {
    const question = Question.create({
      authorId: new UniqueEntityID(authorId),
      title,
      content,
    })

    const questionAttachments = attachmentsIds.map((attachmentId) => {
      return QuestionAttachment.create({
        attachmentId: new UniqueEntityID(attachmentId),
        questionId: question.id,
      })
    })

    question.attachments = new QuestionAttachmentList(questionAttachments)

    await this.questionsRepository.create(question)

    return right({
      question,
    })
  }
}
