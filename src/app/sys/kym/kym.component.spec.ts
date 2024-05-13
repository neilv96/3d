import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KymComponent } from './kym.component';

describe('KymComponent', () => {
  let component: KymComponent;
  let fixture: ComponentFixture<KymComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [KymComponent]
    });
    fixture = TestBed.createComponent(KymComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
