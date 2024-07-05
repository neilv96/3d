import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SandboxThreeComponent } from './sandbox-three.component';

describe('SandboxThreeComponent', () => {
  let component: SandboxThreeComponent;
  let fixture: ComponentFixture<SandboxThreeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SandboxThreeComponent]
    });
    fixture = TestBed.createComponent(SandboxThreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
