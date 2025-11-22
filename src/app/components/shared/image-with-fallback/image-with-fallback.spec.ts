import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageWithFallback } from './image-with-fallback';

describe('ImageWithFallback', () => {
  let component: ImageWithFallback;
  let fixture: ComponentFixture<ImageWithFallback>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageWithFallback]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImageWithFallback);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
