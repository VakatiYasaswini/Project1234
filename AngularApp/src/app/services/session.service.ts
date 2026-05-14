import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserService } from './user.service';

const API_URL = 'http://localhost:7132/api/v1';

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  constructor(private http: HttpClient, private userService: UserService) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': 'Bearer ' + this.userService.getToken()
    });
  }

  // GET /api/v1/sessions/event/:eventId
  getSessionsByEvent(eventId: string): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/sessions/event/${eventId}`);
  }

  // POST /api/v1/sessions — Admin only
  addSession(data: any): Observable<any> {
    return this.http.post(`${API_URL}/sessions`, data, { headers: this.getHeaders() });
  }

  // PUT /api/v1/sessions/:sessionId/assign-speaker/:speakerId — Admin only
  assignSpeaker(sessionId: string, speakerId: string): Observable<any> {
    return this.http.put(
      `${API_URL}/sessions/${sessionId}/assign-speaker/${speakerId}`,
      {},
      { headers: this.getHeaders() }
    );
  }
}