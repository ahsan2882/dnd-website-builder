import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TRADEMARK_NAME } from '../../../models/constants';
import { CustomButton } from '../../shared/custom-button/custom-button';
import { SiteLogo } from '../../shared/site-logo/site-logo';

@Component({
  selector: 'app-nav-menu',
  imports: [CustomButton, SiteLogo],
  templateUrl: './nav-menu.html',
  styleUrl: './nav-menu.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavMenu {
  readonly trademark: string = TRADEMARK_NAME;
  readonly navItems = [
    { href: '#features', label: 'Features' },
    { href: '#templates', label: 'Templates' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#docs', label: 'Docs' },
  ];
  readonly signInButtonText: string = 'Sign in';
  readonly getStartedButtonText: string = 'Start Free';
}
