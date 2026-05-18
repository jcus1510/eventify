import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Event} from '../domain/model/event.entity';
import {EventsResponse, EventResource} from './events-response';
import {EventAssembler} from './event-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';


/**
 * Endpoint client for category CRUD operations.
 */
export class EventsApiEndpoint extends BaseApiEndpoint<Event, EventResource, EventsResponse, EventAssembler> {
  /**
   * Creates an instance of EventsApiEndpoint.
   * @param http - The HttpClient to be used for making API requests.
   */
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderEventsEndpointPath}`, new EventAssembler());
  }
}
