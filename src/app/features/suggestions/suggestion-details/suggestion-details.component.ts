import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrl: './suggestion-details.component.css'
})
export class SuggestionDetailsComponent implements OnInit {
  suggestion: any;
  id: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private suggestionService: SuggestionService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadSuggestionDetails();
  }

  loadSuggestionDetails(): void {
    this.suggestionService.getSuggestionById(this.id).subscribe({
      next: (data) => {
        this.suggestion = data;
      },
      error: (err) => {
        console.error('Error loading suggestion details:', err);
      }
    });
  }

  backToList(): void {
    this.router.navigate(['/suggestions/suggestions']);
  }

  updateSuggestion(): void {
    this.router.navigate(['/add-suggestion'], { queryParams: { id: this.id } });
  }

  getStatusLabel(status: string): string {
    return this.suggestionService.getStatusLabel(status);
  }
}
