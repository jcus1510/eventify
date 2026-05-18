import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Event} from '../domain/model/event.entity';
import {EventsResponse, EventResource} from './events-response';


export class EventAssembler implements BaseAssembler<Event, EventResource, EventsResponse> {

  toEntitiesFromResponse(response: EventsResponse): Event[] {
    return response.events.map(resource => this.toEntityFromResource(resource as EventResource));
  }


  toEntityFromResource(resource: EventResource): Event {
    return new Event({
      id: resource.id,
      name: resource.name,
      description: resource.description,
      scheduledAt: resource.scheduledAt,
    });
  }


  toResourceFromEntity(entity: Event): EventResource {
    return {
      id: entity.id,
      name: entity.name,
      description: entity.description,
      scheduledAt: entity.scheduledAt
    } as EventResource;
  }
}
