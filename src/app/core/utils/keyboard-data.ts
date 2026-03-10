import { KeyboardLayout, KeyboardKey } from '../models';

export const KEYBOARD_LAYOUT: KeyboardLayout = {
  rows: [
    // Row 1
    [
      { key: '1', row: 0, position: 0, shiftKey: '!', finger: 'leftPinky' },
      { key: '2', row: 0, position: 1, shiftKey: '@', finger: 'leftRing' },
      { key: '3', row: 0, position: 2, shiftKey: '#', finger: 'leftMiddle' },
      { key: '4', row: 0, position: 3, shiftKey: '$', finger: 'leftIndex' },
      { key: '5', row: 0, position: 4, shiftKey: '%', finger: 'leftIndex' },
      { key: '6', row: 0, position: 5, shiftKey: '^', finger: 'rightIndex' },
      { key: '7', row: 0, position: 6, shiftKey: '&', finger: 'rightIndex' },
      { key: '8', row: 0, position: 7, shiftKey: '*', finger: 'rightMiddle' },
      { key: '9', row: 0, position: 8, shiftKey: '(', finger: 'rightRing' },
      { key: '0', row: 0, position: 9, shiftKey: ')', finger: 'rightPinky' }
    ],
    // Row 2 - Top letter row
    [
      { key: 'Q', row: 1, position: 0, finger: 'leftPinky' },
      { key: 'W', row: 1, position: 1, finger: 'leftRing' },
      { key: 'E', row: 1, position: 2, finger: 'leftMiddle' },
      { key: 'R', row: 1, position: 3, finger: 'leftIndex' },
      { key: 'T', row: 1, position: 4, finger: 'leftIndex' },
      { key: 'Y', row: 1, position: 5, finger: 'rightIndex' },
      { key: 'U', row: 1, position: 6, finger: 'rightIndex' },
      { key: 'I', row: 1, position: 7, finger: 'rightMiddle' },
      { key: 'O', row: 1, position: 8, finger: 'rightRing' },
      { key: 'P', row: 1, position: 9, finger: 'rightPinky' }
    ],
    // Row 3 - Home row
    [
      { key: 'A', row: 2, position: 0, finger: 'leftPinky' },
      { key: 'S', row: 2, position: 1, finger: 'leftRing' },
      { key: 'D', row: 2, position: 2, finger: 'leftMiddle' },
      { key: 'F', row: 2, position: 3, finger: 'leftIndex' },
      { key: 'G', row: 2, position: 4, finger: 'leftIndex' },
      { key: 'H', row: 2, position: 5, finger: 'rightIndex' },
      { key: 'J', row: 2, position: 6, finger: 'rightIndex' },
      { key: 'K', row: 2, position: 7, finger: 'rightMiddle' },
      { key: 'L', row: 2, position: 8, finger: 'rightRing' },
      { key: ';', row: 2, position: 9, shiftKey: ':', finger: 'rightPinky' }
    ],
    // Row 4 - Bottom row
    [
      { key: 'Z', row: 3, position: 0, finger: 'leftPinky' },
      { key: 'X', row: 3, position: 1, finger: 'leftRing' },
      { key: 'C', row: 3, position: 2, finger: 'leftMiddle' },
      { key: 'V', row: 3, position: 3, finger: 'leftIndex' },
      { key: 'B', row: 3, position: 4, finger: 'leftIndex' },
      { key: 'N', row: 3, position: 5, finger: 'rightIndex' },
      { key: 'M', row: 3, position: 6, finger: 'rightIndex' },
      { key: ',', row: 3, position: 7, shiftKey: '<', finger: 'rightMiddle' },
      { key: '.', row: 3, position: 8, shiftKey: '>', finger: 'rightRing' },
      { key: '/', row: 3, position: 9, shiftKey: '?', finger: 'rightPinky' }
    ]
  ]
};

export function getKeyboardKey(char: string): KeyboardKey | undefined {
  for (const row of KEYBOARD_LAYOUT.rows) {
    for (const key of row) {
      if (key.key.toLowerCase() === char.toLowerCase() || key.shiftKey?.toLowerCase() === char.toLowerCase()) {
        return key;
      }
    }
  }
  return undefined;
}
