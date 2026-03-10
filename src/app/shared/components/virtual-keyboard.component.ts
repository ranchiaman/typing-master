import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KEYBOARD_LAYOUT, getKeyboardKey } from '../../core/utils/keyboard-data';
import { KeyboardKey } from '../../core/models';

@Component({
  selector: 'app-virtual-keyboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './virtual-keyboard.component.html',
  styleUrls: ['./virtual-keyboard.component.css']
})
export class VirtualKeyboardComponent implements OnInit {
  @Input() currentChar: string = '';
  @Input() highlightedKey: string = '';

  keyboardLayout = KEYBOARD_LAYOUT;

  ngOnInit(): void {
    if (this.currentChar) {
      this.highlightedKey = this.currentChar.toUpperCase();
    }
  }

  isKeyActive(key: string): boolean {
    return key.toUpperCase() === this.highlightedKey.toUpperCase();
  }

  getFingerColor(finger: string): string {
    const colors: { [key: string]: string } = {
      'leftPinky': 'bg-red-300',
      'leftRing': 'bg-yellow-300',
      'leftMiddle': 'bg-green-300',
      'leftIndex': 'bg-blue-300',
      'rightIndex': 'bg-blue-300',
      'rightMiddle': 'bg-green-300',
      'rightRing': 'bg-yellow-300',
      'rightPinky': 'bg-red-300',
      'thumbs': 'bg-purple-300'
    };
    return colors[finger] || 'bg-gray-300';
  }

  getKeyDisplay(key: KeyboardKey): string {
    if (key.key === ' ') {
      return 'Space';
    }
    return key.key;
  }
}
