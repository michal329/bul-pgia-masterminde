import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CodeGeneratorService } from '../service/code-generator.service';
import { GuessEntry } from '../models/guess-entry.model';
import { GuessComponent } from '../guess/guess.component';
import { ResultComponent } from '../result/result.component';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, GuessComponent, ResultComponent],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css']
})
export class BoardComponent implements OnInit {
  secretCode: string[] = [];
  guesses: GuessEntry[] = []; 
  isGameOver: boolean = false;
  maxGuesses: number = 10;

  gameResultMessage: string | null = null;
  gameResultType: 'win' | 'lose' | null = null;

  constructor(private codeGeneratorService: CodeGeneratorService) { }

  ngOnInit(): void {
    this.resetGame();
  }

  handleGuess(guess: string[]): void {
    if (this.isGameOver) return;

    const displayedGuess = [...guess]; 

    const { bulls, hits } = this.calculateBullsAndHits(displayedGuess);

    const newEntry: GuessEntry = { guess: displayedGuess, bulls, hits };
    this.guesses.push(newEntry);

    console.log('Guess submitted:', displayedGuess, '-> bulls:', bulls, 'hits:', hits);
    console.table(this.guesses);

 
    if (bulls === 4) {
      this.isGameOver = true;
      this.gameResultType = 'win';
      this.gameResultMessage = '🎉 ניצחת! ניחשת את הקוד בהצלחה.';
      return;
    }

    if (this.guesses.length >= this.maxGuesses) {
      this.isGameOver = true;
      this.gameResultType = 'lose';
      this.gameResultMessage = 'נגמרו הניסיונות — זה היה הקוד הסודי:';
    }
}

  private calculateBullsAndHits(guess: string[]): { bulls: number, hits: number } {
    let bulls = 0;
    let hits = 0;
   

    const secretCopy = [...this.secretCode];
    const guessCopy = [...guess];

    const secretMatched = [false, false, false, false];
    const guessMatched = [false, false, false, false];

   
    for (let i = 0; i < 4; i++) {
      if (guessCopy[i] === secretCopy[i]) {
        bulls++;
        secretMatched[i] = true;
        guessMatched[i] = true;
      }
    }

   
    for (let g = 0; g < 4; g++) {
      if (guessMatched[g]) continue;
      for (let s = 0; s < 4; s++) {
        if (secretMatched[s]) continue;
        if (guessCopy[g] === secretCopy[s]) {
          hits++;
          secretMatched[s] = true;
          guessMatched[g] = true;
          break;
        }
      }
    }

    return { bulls, hits };
  }

  resetGame(): void {
    this.secretCode = this.codeGeneratorService.generateSecretCode();
    this.guesses = [];
    this.isGameOver = false;
    this.gameResultMessage = null;
    this.gameResultType = null;
  }
}