export interface KeyboardKey {
  key: string;
  row: number;
  position: number;
  shiftKey?: string;
  finger: 'leftPinky' | 'leftRing' | 'leftMiddle' | 'leftIndex' | 'rightIndex' | 'rightMiddle' | 'rightRing' | 'rightPinky' | 'thumbs';
}

export interface KeyboardLayout {
  rows: KeyboardKey[][];
}
