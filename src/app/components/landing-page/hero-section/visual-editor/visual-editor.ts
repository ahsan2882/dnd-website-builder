import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageWithFallback } from '../../../shared/image-with-fallback/image-with-fallback';

@Component({
  selector: 'app-visual-editor',
  imports: [ImageWithFallback],
  templateUrl: './visual-editor.html',
  styleUrl: './visual-editor.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisualEditor {
  readonly componentItems: string[] = [
    'Header',
    'Hero Section',
    'Card Grid',
    'Text Block',
    'Image Gallery',
    'Footer',
  ];
  readonly layoutColors = [
    'bg-blue-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-orange-500',
  ];
}
