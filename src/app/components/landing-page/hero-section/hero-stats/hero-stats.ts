import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-hero-stats',
  imports: [],
  templateUrl: './hero-stats.html',
  styleUrl: './hero-stats.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroStats {
  readonly stats: Array<{ id: number; value: string; label: string }> = [
    { id: 1, value: '2M+', label: 'Creations' },
    { id: 2, value: '150+', label: 'Countries' },
    { id: 3, value: '99.9%', label: 'Satisfaction' },
    { id: 4, value: '0', label: 'Code lines' },
  ];
}
