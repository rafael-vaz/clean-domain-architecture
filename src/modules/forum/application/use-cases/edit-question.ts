import { Either, left, right } from '@/modules/shared/application/result'
import { NotAllowedError } from '@/modules/shared/domain/errors/not-allowed-error'
import { ResourceNotFoundError } from '@/modules/shared/domain/errors/resource-not-found-error'
import { Question } from '@/modules/forum/domain/entities/question'
import { QuestionsRepository } from '@/modules/forum/domain/repositories/questions-repository'
import { QuestionAttachmentsRepository } from '@/modules/forum/domain/repositories/question-attachments-repository'
import { QuestionAttachmentList } from '@/modules/forum/domain/entities/question-attachment-list'
import { QuestionAttachment } from '@/modules/forum/domain/entities/question-attachment'
import { UniqueEntityID } from '@/modules/shared/domain/entities/unique-entity-id'

interface EditQuestionUseCaseRequest {
  authorId: string
  questionId: string
  title: string
  content: string
  attachmentsIds: string[]
}

type EditQuestionUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  {
    question: Question
  }
>

export class EditQuestionUseCase {
  constructor(
    private questionsRepository: QuestionsRepository,
    private questionAttachmentsRepository: QuestionAttachmentsRepository,
  ) {}

  async execute({
    authorId,
    questionId,
    title,
    content,
    attachmentsIds,
  }: EditQuestionUseCaseRequest): Promise<EditQuestionUseCaseResponse> {
    const question = await this.questionsRepository.findById(questionId)

    if (!question) {
      return left(new ResourceNotFoundError())
    }

    if (authorId !== question.authorId.toString()) {
      return left(new NotAllowedError())
    }

    const currentQuestionAttachments =
      await this.questionAttachmentsRepository.findManyByQuestionId(questionId)

    const questionAttachmentList = new QuestionAttachmentList(
      currentQuestionAttachments,
    )

    const questionAttachments = attachmentsIds.map((attachmentId) => {
      return QuestionAttachment.create({
        attachmentId: new UniqueEntityID(attachmentId),
        questionId: question.id,
      })
    })

    questionAttachmentList.update(questionAttachments)

    question.attachments = questionAttachmentList
    question.title = title
    question.content = content

    await this.questionsRepository.save(question)

    return right({
      question,
    })
  }
}
