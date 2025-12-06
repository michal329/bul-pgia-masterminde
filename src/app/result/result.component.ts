import { Component, Input } from '@angular/core';
import { GuessEntry } from '../models/guess-entry.model';
import { CommonModule } from '@angular/common';

// Using the imported GuessEntry model from ../models/guess-entry.model
@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.css']
})
export class ResultComponent {

  @Input() guessHistory: GuessEntry[] = [];
  bullsArray(n: number): any[] {
    return Array(n);
  }

  
  hitsArray(n: number): any[] {
    return Array(n);
  }
}