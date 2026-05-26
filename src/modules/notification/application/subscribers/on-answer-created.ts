import { DomainEvents } from '@/modules/shared/domain/events/domain-events'
import { EventHandler } from '@/modules/shared/domain/events/event-handler'
import { QuestionsRepository } from '@/modules/forum/domain/repositories/questions-repository'
import { AnswerCreatedEvent } from '@/modules/forum/domain/events/answer-created-event'
import { SendNotificationUseCase } from '@/modules/notification/application/use-cases/send-notification'

export class OnAnswerCreated implements EventHandler {
  constructor(
    private questionsRepository: QuestionsRepository,
    private sendNotification: SendNotificationUseCase,
  ) {
    this.setupSubscriptions()
  }

  setupSubscriptions(): void {
    DomainEvents.register(
      this.sendNewAnswerNotification.bind(this),
      AnswerCreatedEvent.name,
    )
  }

  private async sendNewAnswerNotification({ answer }: AnswerCreatedEvent) {
    const question = await this.questionsRepository.findById(
      answer.questionId.toString(),
    )

    if (question) {
      await this.sendNotification.execute({
        recipientId: question.authorId.toString(),
        title: `Nova resposta em "${question.title
          .substring(0, 40)
          .concat('...')}"`,
        content: answer.excerpt,
      })
    }
  }
}
