import { makeAnswer } from '@/modules/forum/test-support/factories/make-answer'
import { InMemoryAnswerAttachmentsRepository } from '@/modules/forum/test-support/repositories/in-memory-answer-attachments-repository'
import { InMemoryAnswersRepository } from '@/modules/forum/test-support/repositories/in-memory-answers-repository'
import { InMemoryQuestionAttachmentsRepository } from '@/modules/forum/test-support/repositories/in-memory-question-attachments-repository'
import { InMemoryQuestionsRepository } from '@/modules/forum/test-support/repositories/in-memory-questions-repository'
import {
  SendNotificationUseCase,
  SendNotificationUseCaseRequest,
  SendNotificationUseCaseResponse,
} from '@/modules/notification/application/use-cases/send-notification'
import { InMemoryNotificationsRepository } from '@/modules/notification/test-support/repositories/in-memory-notifications-repository'
import { makeQuestion } from '@/modules/forum/test-support/factories/make-question'
import { SpyInstance } from 'vitest'
import { waitFor } from '@/modules/notification/test-support/utils/wait-for'
import { OnQuestionBestAnswerChosen } from '@/modules/notification/application/subscribers/on-question-best-answer-chosen'

let inMemoryQuestionAttachmentsRepository: InMemoryQuestionAttachmentsRepository
let inMemoryQuestionsRepository: InMemoryQuestionsRepository
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository
let inMemoryAnswersRepository: InMemoryAnswersRepository
let inMemoryNotificationsRepository: InMemoryNotificationsRepository
let sendNotificationUseCase: SendNotificationUseCase

let sendNotificationExecuteSpy: SpyInstance<
  [SendNotificationUseCaseRequest],
  Promise<SendNotificationUseCaseResponse>
>

describe('On Question Best Answer Chosen', () => {
  beforeEach(() => {
    inMemoryQuestionAttachmentsRepository =
      new InMemoryQuestionAttachmentsRepository()
    inMemoryQuestionsRepository = new InMemoryQuestionsRepository(
      inMemoryQuestionAttachmentsRepository,
    )
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository()
    inMemoryAnswersRepository = new InMemoryAnswersRepository(
      inMemoryAnswerAttachmentsRepository,
    )
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository()
    sendNotificationUseCase = new SendNotificationUseCase(
      inMemoryNotificationsRepository,
    )

    sendNotificationExecuteSpy = vi.spyOn(sendNotificationUseCase, 'execute')

    new OnQuestionBestAnswerChosen(
      inMemoryAnswersRepository,
      sendNotificationUseCase,
    )
  })

  it('should send a notification when topic has new best answer chosen', async () => {
    const question = makeQuestion()
    const answer = makeAnswer({ questionId: question.id })

    inMemoryQuestionsRepository.create(question)
    inMemoryAnswersRepository.create(answer)

    question.bestAnswerId = answer.id

    inMemoryQuestionsRepository.save(question)

    await waitFor(() => {
      expect(sendNotificationExecuteSpy).toHaveBeenCalled()
    })
  })
})
