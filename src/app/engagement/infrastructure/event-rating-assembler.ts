import { EventRatingResource, EventRatingsResponse } from './event-ratings-response';
import { EventRating } from '../domain/model/event-rating.entity';
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';

/**
 * Maps eventRating entities to and from API resources.
 */
export class EventRatingAssembler implements BaseAssembler<
  EventRating,
  EventRatingResource,
  EventRatingsResponse
> {
  toEntitiesFromResponse(response: EventRatingsResponse): EventRating[] {
    console.log(response);
    return response.eventratings.map((resource) =>
      this.toEntityFromResource(resource as EventRatingResource),
    );
  }

  toEntityFromResource(resource: EventRatingResource): EventRating {
    return new EventRating({
      id: resource.id,
      eventId: resource.eventId,
      attendeeId: resource.attendeeId,
      rating: resource.rating,
      ratedAt: resource.ratedAt,
    });
  }

  /**
   * Converts a EventRating entity to a EventRatingResource.
   * @param entity - The entity to convert.
   * @returns The converted EventRatingResource.
   */
  toResourceFromEntity(entity: EventRating): EventRatingResource {
    return {
      id: entity.id,
      eventId: entity.eventId,
      attendeeId: entity.attendeeId,
      rating: entity.rating,
      ratedAt: entity.ratedAt,
    } as EventRatingResource;
  }
}
