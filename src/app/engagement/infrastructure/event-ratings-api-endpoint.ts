import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { EventRating } from '../domain/model/event-rating.entity';
import { EventRatingResource, EventRatingsResponse } from './event-ratings-response';
import { EventRatingAssembler } from './event-rating-assembler';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

/**
 * Endpoint client for eventRating CRUD operations.
 */
export class EventRatingsApiEndpoint extends BaseApiEndpoint<
  EventRating,
  EventRatingResource,
  EventRatingsResponse,
  EventRatingAssembler
> {
  /**
   * Creates an instance of EventRatingsApiEndpoint.
   * @param http - The HttpClient to be used for making API requests.
   */
  constructor(http: HttpClient) {
    super(
      http,
      `${environment.platformProviderApiBaseUrl}${environment.platformProviderEventRatingsEndpointPath}`,
      new EventRatingAssembler(),
    );
  }
}
