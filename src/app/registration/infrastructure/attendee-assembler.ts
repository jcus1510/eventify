import {AttendeeResource, AttendeesResponse} from './attendees-response';
import {Attendee} from '../domain/model/attendee.entity';
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';

/**
 * Maps attendee entities to and from API resources.
 */
export class AttendeeAssembler implements BaseAssembler<Attendee, AttendeeResource, AttendeesResponse> {

  toEntitiesFromResponse(response: AttendeesResponse): Attendee[] {
    console.log(response);
    return response.attendees.map(resource => this.toEntityFromResource(resource as AttendeeResource));
  }

  toEntityFromResource(resource: AttendeeResource): Attendee {
    return new Attendee({
      id: resource.id,
      firstName: resource.firstName,
      lastName: resource.lastName,
      ticketIdentifier:resource.ticketIdentifier,
      checkedInAt: resource.checkedInAt,
      eventId: resource.eventId
    });
  }

  /**
   * Converts a Attendee entity to a AttendeeResource.
   * @param entity - The entity to convert.
   * @returns The converted AttendeeResource.
   */
  toResourceFromEntity(entity: Attendee): AttendeeResource {
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      ticketIdentifier: entity.ticketIdentifier,
      eventId: entity.eventId,
    } as AttendeeResource;
  }
}
