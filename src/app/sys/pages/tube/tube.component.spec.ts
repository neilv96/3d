import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TubeComponent } from './tube.component';

describe('TubeComponent', () => {
  let component: TubeComponent;
  let fixture: ComponentFixture<TubeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TubeComponent]
    });
    fixture = TestBed.createComponent(TubeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
