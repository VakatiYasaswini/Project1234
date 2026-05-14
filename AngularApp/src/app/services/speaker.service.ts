import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserService } from './user.service';

const API_URL = 'http://localhost:7132/api/v1';

@Injectable({
  providedIn: 'root'
})
export class SpeakerService {

  constructor(private http: HttpClient, private userService: UserService) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': 'Bearer ' + this.userService.getToken()
    });
  }

  // GET /api/v1/speakers — public
  getAllSpeakers(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/speakers`);
  }

  // POST /api/v1/speakers — Admin only
  addSpeaker(data: any): Observable<any> {
    return this.http.post(`${API_URL}/speakers`, data, { headers: this.getHeaders() });
  }

  // DELETE /api/v1/speakers/:id — Admin only
  deleteSpeaker(id: string): Observable<any> {
    return this.http.delete(`${API_URL}/speakers/${id}`, { headers: this.getHeaders() });
  }
}