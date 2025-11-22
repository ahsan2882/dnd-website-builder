import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ImageWithFallback } from '../../shared/image-with-fallback/image-with-fallback';
import { HeadlineTag } from '../../shared/headline-tag/headline-tag';

@Component({
  selector: 'app-showcase',
  imports: [ImageWithFallback, HeadlineTag],
  templateUrl: './showcase.html',
  styleUrl: './showcase.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Showcase {
  readonly headlineTagText1: string = 'Visual Editor';
  readonly headlineTagText2: string = 'Components Library';
  readonly showCaseFeatures = [
    'Drag & drop any element anywhere',
    'Real-time collaboration with team',
    'One-click publish to custom domain',
    'Built-in SEO optimization tools',
    'Advanced animation controls',
    'Version history & restore',
  ];
}
