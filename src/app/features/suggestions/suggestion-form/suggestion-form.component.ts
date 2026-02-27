import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html'
})
export class SuggestionFormComponent implements OnInit {

  suggestionForm!: FormGroup;
  isEditMode: boolean = false;
  suggestionId: number = 0;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private route: ActivatedRoute,
    private suggestionService: SuggestionService
  ) {}

  ngOnInit(): void {
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', Validators.required],
      date: [{ value: new Date(), disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });

    // Check if we're in edit mode
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.suggestionId = Number(params['id']);
        this.loadSuggestionForEdit();
      }
    });
  }

  loadSuggestionForEdit(): void {
    this.suggestionService.getSuggestionById(this.suggestionId).subscribe({
      next: (data) => {
        this.suggestionForm.patchValue({
          title: data.title,
          description: data.description,
          category: data.category,
          date: data.date,
          status: data.status
        });
      },
      error: (err) => {
        console.error('Error loading suggestion for edit:', err);
      }
    });
  }

  onSubmit() {
    if (this.suggestionForm.valid) {
      const suggestionData = {
        ...this.suggestionForm.getRawValue(),
        nbLikes: 0
      };

      if (this.isEditMode) {
        // Update existing suggestion
        const updatedSuggestion: Suggestion = {
          id: this.suggestionId,
          ...suggestionData
        };
        
        this.suggestionService.updateSuggestion(updatedSuggestion).subscribe({
          next: () => {
            this.router.navigate(['/suggestions/suggestions']);
          },
          error: (err) => {
            console.error('Error updating suggestion:', err);
          }
        });
      } else {
        // Add new suggestion
        this.suggestionService.addSuggestion(suggestionData).subscribe({
          next: () => {
            this.router.navigate(['/suggestions/suggestions']);
          },
          error: (err) => {
            console.error('Error adding suggestion:', err);
          }
        });
      }
    }
  }

  get f() {
    return this.suggestionForm.controls;
  }
}
