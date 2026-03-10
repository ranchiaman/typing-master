import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-typing-test',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './typing-test.component.html',
  styleUrls: ['./typing-test.component.css']
})
export class TypingTestComponent implements OnInit {
  selectedDuration: number | null = null;
  selectedType: 'words' | 'quotes' | 'paragraphs' | null = null;

  durations = [30, 60, 180, 300];
  testTypes: Array<{value: 'words' | 'quotes' | 'paragraphs', label: string, description: string}> = [
    { value: 'words', label: 'Words', description: 'Test with random common words' },
    { value: 'quotes', label: 'Quotes', description: 'Test with famous quotes' },
    { value: 'paragraphs', label: 'Paragraphs', description: 'Test with paragraphs' }
  ];

  ngOnInit(): void {}

  canStartTest(): boolean {
    return this.selectedDuration !== null && this.selectedType !== null;
  }

  getStartLink(): any[] {
    if (this.canStartTest()) {
      return ['/typing-test/start', { duration: this.selectedDuration, type: this.selectedType }];
    }
    return [];
  }
}
