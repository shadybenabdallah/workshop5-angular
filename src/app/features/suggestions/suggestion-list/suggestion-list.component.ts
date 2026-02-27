import { Component, OnInit } from '@angular/core';
import { SuggestionService } from '../../../core/services/suggestion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrl: './suggestion-list.component.css'
})
export class SuggestionListComponent implements OnInit {
  suggestions: any[] = [];

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.suggestionService.getSuggestionsList().subscribe({
      next: (data) => {
        this.suggestions = data;
      },
      error: (err) => {
        console.error('Error loading suggestions:', err);
      }
    });
  }

  deleteSuggestion(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette suggestion?')) {
      this.suggestionService.deleteSuggestion(id).subscribe({
        next: () => {
          this.loadSuggestions(); // Reload the list
        },
        error: (err) => {
          console.error('Error deleting suggestion:', err);
        }
      });
    }
  }

  updateLikes(id: number, currentLikes: number): void {
    const newLikes = currentLikes + 1;
    this.suggestionService.updateLikes(id, newLikes).subscribe({
      next: () => {
        this.loadSuggestions(); // Reload the list to show updated likes
      },
      error: (err) => {
        console.error('Error updating likes:', err);
      }
    });
  }

  getStatusLabel(status: string): string {
    return this.suggestionService.getStatusLabel(status);
  }
}
