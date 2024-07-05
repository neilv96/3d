import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaptopIframeComponent } from './laptop-iframe.component';

describe('HomeComponent', () => {
  let component: LaptopIframeComponent;
  let fixture: ComponentFixture<LaptopIframeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ LaptopIframeComponent]
    });
    fixture = TestBed.createComponent(LaptopIframeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
