import { Component, Input, Output, EventEmitter, ViewChild, ElementRef, AfterViewInit, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TypingEngineService } from '../../core/services/typing-engine.service';
import { VirtualKeyboardComponent } from '../components/virtual-keyboard.component';

@Component({
  selector: 'app-typing-engine',
  standalone: true,
  imports: [CommonModule, VirtualKeyboardComponent],
  templateUrl: './typing-engine.component.html',
  styleUrls: ['./typing-engine.component.css']
})
export class TypingEngineComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() textToType: string = '';
  @Input() duration: number | null = null; // in seconds, null for no limit
  @Output() complete = new EventEmitter<any>();
  @Output() contentChange = new EventEmitter<any>();
  
  @ViewChild('textInput') textInput!: ElementRef<HTMLInputElement>;
  @ViewChild('textDisplay') textDisplay!: ElementRef<HTMLDivElement>;

  typedText: string = '';
  currentPosition: number = 0;
  wpm$ = this.typingEngine.wpm$;
  accuracy$ = this.typingEngine.accuracy$;
  elapsedTime$ = this.typingEngine.elapsedTime$;
  isActive$ = this.typingEngine.isActive$;
  
  isCompleted: boolean = false;
  timeRemaining: number = 0;
  private timerInterval: any;

  constructor(private typingEngine: TypingEngineService) {}

  ngOnInit(): void {
    this.typingEngine.reset();
    if (this.duration) {
      this.timeRemaining = this.duration;
    }
  }

  get textToTypeArray(): string[] {
    return this.textToType.split('');
  }

  ngAfterViewInit(): void {
    if (this.textInput) {
      this.textInput.nativeElement.focus();
    }

    if (this.duration) {
      this.startTimer();
    }
  }

  onKeyPress(event: KeyboardEvent): void {
    if (this.isCompleted) {
      event.preventDefault();
      return;
    }

    const char = event.key;
    
    if (char === 'Backspace') {
      event.preventDefault();
      this.handleBackspace();
      return;
    }

    if (char.length !== 1) {
      return;
    }

    if (this.currentPosition >= this.textToType.length) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    
    const expectedChar = this.textToType[this.currentPosition];
    this.typingEngine.handleKeyPress(this.textToType, char);
    this.typedText += char;
    this.currentPosition++;
    this.contentChange.emit({
      typed: this.typedText,
      position: this.currentPosition
    });

    if (this.currentPosition >= this.textToType.length) {
      this.completeTest();
    }

    this.scrollToCurrentPosition();
  }

  handleBackspace(): void {
    if (this.currentPosition > 0) {
      this.currentPosition--;
      this.typedText = this.typedText.slice(0, -1);
      this.typingEngine.handleBackspace(this.textToType);
      this.contentChange.emit({
        typed: this.typedText,
        position: this.currentPosition
      });
      this.scrollToCurrentPosition();
    }
  }

  private startTimer(): void {
    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      if (this.timeRemaining <= 0) {
        clearInterval(this.timerInterval);
        this.completeTest();
      }
    }, 1000);
  }

  private completeTest(): void {
    this.isCompleted = true;
    this.typingEngine.stop();
    clearInterval(this.timerInterval);

    const metrics = this.typingEngine.calculateFinalMetrics(this.textToType.length);
    this.complete.emit({
      ...metrics,
      textTyped: this.typedText,
      originalText: this.textToType
    });
  }

  private scrollToCurrentPosition(): void {
    if (this.textDisplay) {
      const element = this.textDisplay.nativeElement;
      const charElements = element.querySelectorAll('span');
      if (charElements[this.currentPosition - 1]) {
        charElements[this.currentPosition - 1].scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center' 
        });
      }
    }
  }

  getCharClass(index: number): string {
    if (index < this.currentPosition) {
      if (this.typedText[index] === this.textToType[index]) {
        return 'text-green-500 font-semibold';
      } else {
        return 'text-red-500 font-semibold bg-red-100';
      }
    } else if (index === this.currentPosition) {
      return 'bg-yellow-300 font-bold animate-pulse';
    } else {
      return 'text-gray-400';
    }
  }

  resetTest(): void {
    this.typedText = '';
    this.currentPosition = 0;
    this.isCompleted = false;
    this.typingEngine.reset();
    if (this.duration) {
      this.timeRemaining = this.duration;
      this.startTimer();
    }
    if (this.textInput) {
      this.textInput.nativeElement.focus();
    }
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  ngOnDestroy(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }
}
