import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstancedCubesComponent } from './instanced-cubes.component';

describe('InstancedCubesComponent', () => {
  let component: InstancedCubesComponent;
  let fixture: ComponentFixture<InstancedCubesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InstancedCubesComponent]
    });
    fixture = TestBed.createComponent(InstancedCubesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
