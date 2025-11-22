import { ChangeDetectionStrategy, Component } from '@angular/core';
import { KeyValuePipe } from '@angular/common';
import { SiteLogo } from '../../shared/site-logo/site-logo';
import { TRADEMARK_NAME } from '../../../models/constants';

@Component({
  selector: 'app-footer',
  imports: [SiteLogo, KeyValuePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  readonly trademark: string = TRADEMARK_NAME;

  readonly footerLinks: Record<string, string[]> = {
    Product: ['Features', 'Templates', 'Pricing', 'Integrations', 'Changelog'],
    Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
    Resources: ['Documentation', 'Tutorials', 'Support', 'Community', 'Status'],
    Legal: ['Privacy', 'Terms', 'Security', 'Cookies', 'Licenses'],
  };
}
