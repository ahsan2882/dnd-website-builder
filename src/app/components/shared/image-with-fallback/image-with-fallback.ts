import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-image-with-fallback',
  imports: [],
  templateUrl: './image-with-fallback.html',
  styleUrl: './image-with-fallback.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageWithFallback {
  @Input() src!: string;
  @Input() alt = '';
  @Input() class = '';

  fallbackSrc = '/assets/fallback.jpg'; // change if needed

  onError(event: Event) {
    (event.target as HTMLImageElement).src = this.fallbackSrc;
  }
}
