import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CodeGeneratorService } from '../service/code-generator.service';

@Component({
  selector: 'app-guess',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './guess.component.html',
  styleUrls: ['./guess.component.css']
})
export class GuessComponent {
  currentGuess: string[] = ['', '', '', ''];
  activeIndex: number = 0;
  colorPalette: string[] = [];

  @Output() guessSubmitted = new EventEmitter<string[]>();

  constructor(private codeGeneratorService: CodeGeneratorService) { }

  ngOnInit(): void {
    this.colorPalette = this.codeGeneratorService.COLOR_OPTIONS;
  }

  setActiveSlot(index: number): void {
    this.activeIndex = index;
  }

  selectColor(color: string): void {
    if (this.activeIndex !== null) {
      if (this.currentGuess.includes(color) && this.currentGuess[this.activeIndex] !== color) {
        console.warn(`הצבע ${color} כבר נבחר!`);
        return;
      }
      this.currentGuess[this.activeIndex] = color;
    }
  }

  isInputValid(): boolean {
    return this.currentGuess.every(color => color !== '');
  }

  submitGuess(): void {
    if (!this.isInputValid()) {
      console.error("יש לבחור 4 צבעים שונים לפני הניחוש.");
      return;
    }

    this.guessSubmitted.emit(this.currentGuess);

    this.currentGuess = ['', '', '', ''];
    this.activeIndex = 0;
  }
}