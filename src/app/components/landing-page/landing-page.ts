import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavMenu } from './nav-menu/nav-menu';
import { HeroSection } from './hero-section/hero-section';
import { FeaturesSection } from './features-section/features-section';
import { Showcase } from './showcase/showcase';
import { CallToAction } from './call-to-action/call-to-action';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-landing-page',
  imports: [
    NavMenu,
    HeroSection,
    FeaturesSection,
    Showcase,
    CallToAction,
    Footer,
  ],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage {}
