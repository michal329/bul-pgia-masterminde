import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' 
})
export class CodeGeneratorService {

  public readonly COLOR_OPTIONS: string[] = [
    'red', 
    'blue', 
    'green', 
    'yellow', 
    'purple', 
    'orange'
  ]; 

  constructor() { }


  generateSecretCode(): string[] { 
   
    const colors: string[] = [...this.COLOR_OPTIONS];
    const secretCode: string[] = [];
    for (let i = 0; i < 4; i++) {
      const randomIndex = Math.floor(Math.random() * colors.length);
      const color = colors.splice(randomIndex, 1)[0]; 
      secretCode.push(color);
    }
console.log('Generated secret code:', secretCode);
    return secretCode;
  }
}
