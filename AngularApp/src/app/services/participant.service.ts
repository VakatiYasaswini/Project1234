import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserService } from './user.service';

const API_URL = 'http://localhost:7132/api/v1';

@Injectable({
  providedIn: 'root'
})
export class ParticipantService {

  constructor(private http: HttpClient, private userService: UserService) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': 'Bearer ' + this.userService.getToken()
    });
  }

  // POST /api/v1/participants/register
  registerForEvent(eventId: string): Observable<any> {
    return this.http.post(
      `${API_URL}/participants/register`,
      { eventId: eventId },
      { headers: this.getHeaders() }
    );
  }

  // GET /api/v1/participants/my-events
  getMyEvents(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/participants/my-events`, { headers: this.getHeaders() });
  }
}