import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeadlineTag } from '../../shared/headline-tag/headline-tag';
import { CustomButton } from '../../shared/custom-button/custom-button';
import { SafePipe } from '../../../pipes/safe.pipe';
import { FeaturePills } from './feature-pills/feature-pills';
import { HeroStats } from './hero-stats/hero-stats';
import { VisualEditor } from './visual-editor/visual-editor';

@Component({
  selector: 'app-hero-section',
  imports: [
    HeadlineTag,
    CustomButton,
    SafePipe,
    FeaturePills,
    HeroStats,
    VisualEditor,
  ],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection {
  readonly heroHeadlineTagText: string = 'Where Ideas Become Reality';
  readonly launchBuilderButtonText: string = 'Launch Builder';
  readonly watchDemoButtonText: string = 'Watch Magic Happen';
  readonly headingHtml: string =
    'Your vision.<br/><span class="bg-linear-to-r from-cyan-400 via-fuchsia-400 to-violet-400 text-transparent bg-clip-text">Zero code.</span><br/>Pure magic.';
  readonly heroParagraph: string =
    'The future of web creation is here. Build breathtaking websites with an intelligence that feels like having a design team in your browser.';
}
