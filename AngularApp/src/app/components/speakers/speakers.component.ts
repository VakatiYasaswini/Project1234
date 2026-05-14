import { Component, OnInit } from '@angular/core';
import { SpeakerService } from '../../services/speaker.service';

@Component({
  selector: 'app-speakers',
  standalone: false,
  templateUrl: './speakers.component.html',
  styleUrls: ['./speakers.component.css']
})
export class SpeakersComponent implements OnInit {
  speakers: any[] = [];
  speakerName: string = '';
  successMessage: string = '';
  errorMessage: string = '';
  showForm: boolean = false;

  constructor(private speakerService: SpeakerService) { }

  ngOnInit(): void {
    this.loadSpeakers();
  }

  loadSpeakers(): void {
    this.speakerService.getAllSpeakers().subscribe({
      next: (data: any) => { this.speakers = data; },
      error: () => { this.errorMessage = 'Could not load speakers.'; }
    });
  }

  openAddForm(): void {
    this.speakerName = '';
    this.showForm = true;
  }

  cancelForm(): void {
    this.showForm = false;
  }

  addSpeaker(): void {
    this.errorMessage = '';
    this.speakerService.addSpeaker({ speakerName: this.speakerName }).subscribe({
      next: () => {
        this.successMessage = 'Speaker added!';
        this.showForm = false;
        this.loadSpeakers();
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: () => { this.errorMessage = 'Could not add speaker. Name may already exist.'; }
    });
  }

  deleteSpeaker(id: string): void {
    if (confirm('Are you sure you want to delete this speaker?')) {
      this.speakerService.deleteSpeaker(id).subscribe({
        next: () => {
          this.successMessage = 'Speaker deleted.';
          this.loadSpeakers();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: () => { this.errorMessage = 'Could not delete speaker.'; }
      });
    }
  }
}