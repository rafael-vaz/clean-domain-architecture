import { Entity } from '@/modules/shared/domain/entities/entity'
import { UniqueEntityID } from '@/modules/shared/domain/entities/unique-entity-id'

interface InstructorProps {
  name: string
}

export class Instructor extends Entity<InstructorProps> {
  static create(props: InstructorProps, id?: UniqueEntityID) {
    const instructor = new Instructor(props, id)

    return instructor
  }
}
