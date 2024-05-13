import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuStackComponent } from './menu-stack.component';

describe('MenuStackComponent', () => {
  let component: MenuStackComponent;
  let fixture: ComponentFixture<MenuStackComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MenuStackComponent]
    });
    fixture = TestBed.createComponent(MenuStackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
