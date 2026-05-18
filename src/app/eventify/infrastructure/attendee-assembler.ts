import {AttendeeResource, AttendeesResponse} from './attendees-response';
import {Attendee} from '../domain/model/attendee.entity';
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';

/**
 * Maps attendee entities to and from API resources.
 */
export class AttendeeAssembler implements BaseAssembler<Attendee, AttendeeResource, AttendeesResponse> {
  /**
   * Converts a AttendeesResponse to an array of Attendee entities.
   * @param response - The API response containing attendees.
   * @returns An array of Attendee entities.
   */
  toEntitiesFromResponse(response: AttendeesResponse): Attendee[] {
    console.log(response);
    return response.attendees.map(resource => this.toEntityFromResource(resource as AttendeeResource));
  }

  /**
   * Converts a AttendeeResource to a Attendee entity.
   * @param resource - The resource to convert.
   * @returns The converted Attendee entity.
   */
  toEntityFromResource(resource: AttendeeResource): Attendee {
    return new Attendee({
      id: resource.id,
      title: resource.title,
      description: resource.description,
      categoryId: resource.categoryId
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
      title: entity.title,
      description: entity.description,
      categoryId: entity.categoryId
    } as AttendeeResource;
  }
}
