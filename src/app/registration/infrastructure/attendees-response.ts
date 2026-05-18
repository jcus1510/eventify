import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';
import { Event } from '../domain/model/event.entity';

/**
 * Resource representation of a attendee.
 */
export interface AttendeeResource extends BaseResource {
  id: number;
  firstName: string;
  lastName: string;
  ticketIdentifier: string;
  checkedInAt: boolean;
  eventId: number;

}

/**
 * Response envelope for attendee collection queries.
 */
export interface AttendeesResponse extends BaseResponse {
  /**
   * Array of attendee resources included in the response.
   */
  attendees: AttendeeResource[];
}
