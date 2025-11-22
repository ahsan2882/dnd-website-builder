import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeadlineTag } from './headline-tag';

describe('HeadlineTag', () => {
  let component: HeadlineTag;
  let fixture: ComponentFixture<HeadlineTag>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeadlineTag]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeadlineTag);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
