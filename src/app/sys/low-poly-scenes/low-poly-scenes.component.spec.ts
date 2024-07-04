import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LowPolyScenesComponent } from './low-poly-scenes.component';

describe('LowPolyScenesComponent', () => {
  let component: LowPolyScenesComponent;
  let fixture: ComponentFixture<LowPolyScenesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LowPolyScenesComponent]
    });
    fixture = TestBed.createComponent(LowPolyScenesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
