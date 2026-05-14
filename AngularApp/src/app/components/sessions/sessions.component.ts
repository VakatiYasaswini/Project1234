import { Component, OnInit } from '@angular/core';
import { SessionService } from '../../services/session.service';
import { SpeakerService } from '../../services/speaker.service';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-sessions',
  standalone: false,
  templateUrl: './sessions.component.html',
  styleUrls: ['./sessions.component.css']
})
export class SessionsComponent implements OnInit {
  events: any[] = [];
  sessions: any[] = [];
  speakers: any[] = [];
  selectedEventId: string = '';
  successMessage: string = '';
  errorMessage: string = '';
  showForm: boolean = false;
  showAssignForm: boolean = false;

  sessionTitle: string = '';
  description: string = '';
  sessionStart: string = '';
  sessionEnd: string = '';
  sessionUrl: string = '';
  assignSessionId: string = '';
  assignSpeakerId: string = '';

  constructor(
    private sessionService: SessionService,
    private speakerService: SpeakerService,
    private eventService: EventService
  ) { }

  ngOnInit(): void {
    this.loadEvents();
    this.loadSpeakers();
  }

  loadEvents(): void {
    this.eventService.getAllEvents(1, 100).subscribe({
      next: (response: any) => { this.events = response.data || response; },
      error: () => { this.errorMessage = 'Could not load events.'; }
    });
  }

  loadSpeakers(): void {
    this.speakerService.getAllSpeakers().subscribe({
      next: (data: any) => { this.speakers = data; },
      error: () => { }
    });
  }

  onEventChange(): void {
    if (this.selectedEventId) {
      this.sessionService.getSessionsByEvent(this.selectedEventId).subscribe({
        next: (data: any) => { this.sessions = data; },
        error: () => { this.errorMessage = 'Could not load sessions.'; }
      });
    }
  }

  openAddForm(): void {
    this.showForm = true;
    this.showAssignForm = false;
    this.sessionTitle = '';
    this.description = '';
    this.sessionStart = '';
    this.sessionEnd = '';
    this.sessionUrl = '';
  }

  cancelForm(): void {
    this.showForm = false;
    this.showAssignForm = false;
  }

  addSession(): void {
    this.errorMessage = '';
    const data = {
      eventId: this.selectedEventId,
      sessionTitle: this.sessionTitle,
      description: this.description,
      sessionStart: this.sessionStart,
      sessionEnd: this.sessionEnd,
      sessionUrl: this.sessionUrl
    };
    this.sessionService.addSession(data).subscribe({
      next: () => {
        this.successMessage = 'Session added!';
        this.showForm = false;
        this.onEventChange();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: () => { this.errorMessage = 'Could not add session.'; }
    });
  }

  openAssignForm(sessionId: string): void {
    this.assignSessionId = sessionId;
    this.assignSpeakerId = '';
    this.showAssignForm = true;
    this.showForm = false;
  }

  assignSpeaker(): void {
    this.sessionService.assignSpeaker(this.assignSessionId, this.assignSpeakerId).subscribe({
      next: () => {
        this.successMessage = 'Speaker assigned!';
        this.showAssignForm = false;
        this.onEventChange();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: () => { this.errorMessage = 'Could not assign speaker.'; }
    });
  }
}