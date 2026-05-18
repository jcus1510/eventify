import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Attendee} from '../domain/model/attendee.entity';
import {AttendeeResource, AttendeesResponse} from './attendees-response';
import {AttendeeAssembler} from './attendee-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';

/**
 * Endpoint client for attendee CRUD operations.
 */
export class AttendeesApiEndpoint extends BaseApiEndpoint<Attendee, AttendeeResource, AttendeesResponse, AttendeeAssembler> {
  /**
   * Creates an instance of AttendeesApiEndpoint.
   * @param http - The HttpClient to be used for making API requests.
   */
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderAttendeesEndpointPath}`, new AttendeeAssembler());
  }
}
