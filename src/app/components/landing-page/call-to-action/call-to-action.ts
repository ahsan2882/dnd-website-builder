import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeadlineTag } from '../../shared/headline-tag/headline-tag';
import { CustomButton } from '../../shared/custom-button/custom-button';

@Component({
  selector: 'app-call-to-action',
  imports: [HeadlineTag, CustomButton],
  templateUrl: './call-to-action.html',
  styleUrl: './call-to-action.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CallToAction {
  readonly headlineTagText = 'Start building today';
  readonly startButton = 'Start Building Free';
}
