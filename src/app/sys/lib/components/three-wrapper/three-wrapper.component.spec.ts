import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreeWrapperComponent } from './three-wrapper.component';

describe('ThreeWrapperComponent', () => {
  let component: ThreeWrapperComponent;
  let fixture: ComponentFixture<ThreeWrapperComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ThreeWrapperComponent]
    });
    fixture = TestBed.createComponent(ThreeWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
