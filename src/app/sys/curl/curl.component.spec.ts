import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurlComponent } from './curl.component';

describe('CurlComponent', () => {
  let component: CurlComponent;
  let fixture: ComponentFixture<CurlComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CurlComponent]
    });
    fixture = TestBed.createComponent(CurlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
