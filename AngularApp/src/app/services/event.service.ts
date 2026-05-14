import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EventModel, EventFormModel, CategoryModel } from '../models/event.model';
import { UserService } from './user.service';

const API_URL = 'http://localhost:7132/api/v1';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private http: HttpClient, private userService: UserService) { }

  // Attach JWT token to protected API requests
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': 'Bearer ' + this.userService.getToken()
    });
  }

  // GET /api/v1/events — public, supports pagination
  getAllEvents(page: number = 1, pageSize: number = 100): Observable<any> {
    return this.http.get(`${API_URL}/events?page=${page}&pageSize=${pageSize}`);
  }

  // GET /api/v1/events/:id — public
  getEventById(id: string): Observable<EventModel> {
    return this.http.get<EventModel>(`${API_URL}/events/${id}`);
  }

  // POST /api/v1/events — Admin only
  createEvent(data: EventFormModel): Observable<any> {
    return this.http.post(`${API_URL}/events`, data, { headers: this.getHeaders() });
  }

  // PUT /api/v1/events/:id — Admin only
  updateEvent(id: string, data: EventFormModel): Observable<any> {
    return this.http.put(`${API_URL}/events/${id}`, data, { headers: this.getHeaders() });
  }

  // DELETE /api/v1/events/:id — Admin only
  deleteEvent(id: string): Observable<any> {
    return this.http.delete(`${API_URL}/events/${id}`, { headers: this.getHeaders() });
  }

  // GET /api/v1/categories — public
  getCategories(): Observable<CategoryModel[]> {
    return this.http.get<CategoryModel[]>(`${API_URL}/categories`);
  }
}