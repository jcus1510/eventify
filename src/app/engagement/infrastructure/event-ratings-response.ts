import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';
import { Event } from '../../registration/domain/model/event.entity';
import { Attendee } from '../../registration/domain/model/attendee.entity';

/**
 * Resource representation of a attendee.
 */
export interface EventRatingResource extends BaseResource {
  id: number;
  eventId: number;
  attendeeId: number;
  rating: string;
  ratedAt: boolean;
}

/**
 * Response envelope for attendee collection queries.
 */
export interface EventRatingsResponse extends BaseResponse {
  /**
   * Array of attendee resources included in the response.
   */
  eventratings: EventRatingResource[];
}
