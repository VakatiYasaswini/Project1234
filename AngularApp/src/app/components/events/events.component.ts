import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EventService } from '../../services/event.service';
import { ParticipantService } from '../../services/participant.service';
import { UserService } from '../../services/user.service';
import { EventFormModel } from '../../models/event.model';

@Component({
  selector: 'app-events',
  standalone: false,
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.css']
})
export class EventsComponent implements OnInit {
  // Raw data from API
  allEvents: any[] = [];
  // Filtered + sorted version shown to user
  filteredEvents: any[] = [];

  categories: any[] = [];
  myEvents: any[] = [];

  errorMessage: string = '';
  successMessage: string = '';

  // Search fields
  searchTitle: string = '';
  searchDescription: string = '';
  searchDate: string = '';

  // Sort field
  sortBy: string = 'eventName';
  sortOrder: string = 'asc';

  // Pagination
  currentPage: number = 1;
  pageSize: number = 6;

  // Form state
  showForm: boolean = false;
  isEditing: boolean = false;
  editingId: string = '';
  formData: EventFormModel = {
    eventName: '',
    categoryId: '',
    eventDate: '',
    description: '',
    status: 'Active'
  };

  constructor(
    public userService: UserService,
    private eventService: EventService,
    private participantService: ParticipantService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadEvents();
    this.loadCategories();
    if (this.userService.isLoggedIn() && this.userService.getRole() === 'Participant') {
      this.loadMyEvents();
    }
  }

  loadEvents(): void {
    this.eventService.getAllEvents(1, 100).subscribe({
      next: (response:any) => {
        this.allEvents = response.data || response;
        this.applyFilters();
      },
      error: () => { this.errorMessage = 'Could not load events. Make sure the API is running.'; }
    });
  }

  loadCategories(): void {
    this.eventService.getCategories().subscribe({
      next: (data: any) => { this.categories = data; },
      error: () => { }
    });
  }

  loadMyEvents(): void {
    this.participantService.getMyEvents().subscribe({
      next: (data: any) => { this.myEvents = data; },
      error: () => { }
    });
  }

  // --- SEARCH LOGIC ---
  // Called whenever any search field changes (using (input) binding in HTML)
  applyFilters(): void {
    let result = [...this.allEvents];

    // Filter by title
    if (this.searchTitle.trim()) {
      result = result.filter(e =>
        e.eventName.toLowerCase().includes(this.searchTitle.trim().toLowerCase())
      );
    }

    // Filter by description
    if (this.searchDescription.trim()) {
      result = result.filter(e =>
        e.description && e.description.toLowerCase().includes(this.searchDescription.trim().toLowerCase())
      );
    }

    // Filter by date (exact date match: YYYY-MM-DD)
    if (this.searchDate) {
      result = result.filter(e =>
        e.eventDate && e.eventDate.substring(0, 10) === this.searchDate
      );
    }

    // Apply sorting after filtering
    result = this.sortEvents(result);

    this.filteredEvents = result;
    this.currentPage = 1;
  }

  clearSearch(): void {
    this.searchTitle = '';
    this.searchDescription = '';
    this.searchDate = '';
    this.applyFilters();
  }

  // --- SORT LOGIC ---
  onSortChange(): void {
    this.applyFilters();
  }

  sortEvents(events: any[]): any[] {
    return events.sort((a, b) => {
      let valA = '';
      let valB = '';

      if (this.sortBy === 'eventName') {
        valA = a.eventName || '';
        valB = b.eventName || '';
      } else if (this.sortBy === 'eventDate') {
        valA = a.eventDate || '';
        valB = b.eventDate || '';
      } else if (this.sortBy === 'status') {
        valA = a.status || '';
        valB = b.status || '';
      }

      if (this.sortOrder === 'asc') {
        return valA.localeCompare(valB);
      } else {
        return valB.localeCompare(valA);
      }
    });
  }

  // --- PAGINATION ---
  get pagedEvents(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredEvents.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredEvents.length / this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  // --- PARTICIPANT ACTIONS ---
  isRegistered(eventId: string): boolean {
    return this.myEvents.some(e => e.eventId === eventId);
  }

  registerForEvent(eventId: string): void {
    if (!this.userService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.participantService.registerForEvent(eventId).subscribe({
      next: () => {
        this.successMessage = 'Successfully registered for the event!';
        this.loadMyEvents();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: () => { this.errorMessage = 'Could not register. You may already be registered.'; }
    });
  }

  // --- ADMIN ACTIONS ---
  openAddForm(): void {
    this.isEditing = false;
    this.editingId = '';
    this.formData = { eventName: '', categoryId: '', eventDate: '', description: '', status: 'Active' };
    this.showForm = true;
    this.errorMessage = '';
  }

  openEditForm(event: any): void {
    this.isEditing = true;
    this.editingId = event.eventId;
    this.formData = {
      eventName: event.eventName,
      categoryId: event.categoryId,
      eventDate: event.eventDate ? event.eventDate.substring(0, 10) : '',
      description: event.description || '',
      status: event.status
    };
    this.showForm = true;
    this.errorMessage = '';
  }

  cancelForm(): void {
    this.showForm = false;
    this.errorMessage = '';
  }

  saveEvent(): void {
    this.errorMessage = '';
    if (this.isEditing) {
      this.eventService.updateEvent(this.editingId, this.formData).subscribe({
        next: () => {
          this.successMessage = 'Event updated successfully!';
          this.showForm = false;
          this.loadEvents();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: () => { this.errorMessage = 'Could not update event.'; }
      });
    } else {
      this.eventService.createEvent(this.formData).subscribe({
        next: () => {
          this.successMessage = 'Event created successfully!';
          this.showForm = false;
          this.loadEvents();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: () => { this.errorMessage = 'Could not create event. Name may already exist.'; }
      });
    }
  }

  deleteEvent(id: string): void {
    if (confirm('Are you sure you want to delete this event?')) {
      this.eventService.deleteEvent(id).subscribe({
        next: () => {
          this.successMessage = 'Event deleted.';
          this.loadEvents();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: () => { this.errorMessage = 'Could not delete event.'; }
      });
    }
  }
}