import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CubeSceneComponent } from './cube-scene.component';

describe('CubeSceneComponent', () => {
  let component: CubeSceneComponent;
  let fixture: ComponentFixture<CubeSceneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CubeSceneComponent]
    });
    fixture = TestBed.createComponent(CubeSceneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
