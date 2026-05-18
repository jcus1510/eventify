import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

/**
 * Resource representation of a event.
 */
export interface EventResource extends BaseResource {
  /**
   * The unique identifier for the event.
   */
  id: number;

  /**
   * The name of the event.
   */
  name: string;

  description: string;
  scheduledAt: string;
}

/**
 * Response envelope for event collection queries.
 */
export interface EventsResponse extends BaseResponse {
  /**
   * The list of events returned by the API.
   */
  events: EventResource[];
}

