import { inject, Pipe, PipeTransform } from '@angular/core';
import {
  DomSanitizer,
  SafeHtml,
  SafeResourceUrl,
  SafeScript,
  SafeStyle,
  SafeUrl,
} from '@angular/platform-browser';

@Pipe({
  name: 'safe',
})
// WARNING - if you are using this pipe to bypass sanitization of user provided content,
// you may be opening up the application cross site scripting attacks! This pipe should
// only be used with values that come from trusted sources.
export class SafePipe implements PipeTransform {
  private domSanitizer = inject(DomSanitizer);

  transform(
    value: string,
    sanitizationMethod: 'css' | 'html' | 'resource-url' | 'script' | 'url'
  ): SafeStyle | SafeHtml | SafeResourceUrl | SafeScript | SafeUrl {
    if (!value || !sanitizationMethod) {
      return value;
    }

    switch (sanitizationMethod) {
      case 'css':
        return this.domSanitizer.bypassSecurityTrustStyle(value);
      case 'html':
        return this.domSanitizer.bypassSecurityTrustHtml(value);
      case 'resource-url':
        return this.domSanitizer.bypassSecurityTrustResourceUrl(value);
      case 'script':
        return this.domSanitizer.bypassSecurityTrustScript(value);
      case 'url':
        return this.domSanitizer.bypassSecurityTrustUrl(value);
      default:
        return value;
    }
  }
}
