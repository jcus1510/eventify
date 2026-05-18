import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Event} from '../domain/model/event.entity';
import {EventsResponse, EventResource} from './events-response';

/**
 * Maps category entities to and from API resources.
 */
export class EventAssembler implements BaseAssembler<Event, EventResource, EventsResponse> {

  /**
   * Converts a EventsResponse to an array of Event entities.
   * @param response - The API response containing categories.
   * @returns An array of Event entities.
   */
  toEntitiesFromResponse(response: EventsResponse): Event[] {
    return response.categories.map(resource => this.toEntityFromResource(resource as EventResource));
  }

  /**
   * Converts a EventResource to a Event entity.
   * @param resource - The resource to convert.
   * @returns The converted Event entity.
   */
  toEntityFromResource(resource: EventResource): Event {
    return new Event({
      id: resource.id,
      name: resource.name
    });
  }

  /**
   * Converts a Event entity to a EventResource.
   * @param entity - The entity to convert.
   * @returns The converted EventResource.
   */
  toResourceFromEntity(entity: Event): EventResource {
    return {
      id: entity.id,
      name: entity.name
    } as EventResource;
  }
}
