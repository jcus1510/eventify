import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

/**
 * Resource representation of a attendee.
 */
export interface AttendeeResource extends BaseResource {
  /**
   * Unique identifier for the attendee.
   */
  id: number;
  /**
   * Title of the attendee.
   */
  title: string;
  /**
   * Description of the attendee.
   */
  description: string;

  /**
   * Identifier for the category this attendee belongs to.
   */
  categoryId: number;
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
