import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DkComponent } from './dk.component';

describe('DkComponent', () => {
  let component: DkComponent;
  let fixture: ComponentFixture<DkComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DkComponent]
    });
    fixture = TestBed.createComponent(DkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
