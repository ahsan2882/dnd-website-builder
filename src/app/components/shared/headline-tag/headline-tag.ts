import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-headline-tag',
  imports: [],
  templateUrl: './headline-tag.html',
  styleUrl: './headline-tag.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeadlineTag {
  @Input() headlineTagText: string = '';
  @Input() headlineClass: string = '';
  @Input() textClass: string = '';
}
