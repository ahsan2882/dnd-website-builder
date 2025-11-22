import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisualEditor } from './visual-editor';

describe('VisualEditor', () => {
  let component: VisualEditor;
  let fixture: ComponentFixture<VisualEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisualEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisualEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
