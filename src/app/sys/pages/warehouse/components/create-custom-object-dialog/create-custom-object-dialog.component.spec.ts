import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateCustomObjectDialogComponent } from './create-custom-object-dialog.component';

describe('CreateCustomObjectDialogComponent', () => {
  let component: CreateCustomObjectDialogComponent;
  let fixture: ComponentFixture<CreateCustomObjectDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateCustomObjectDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateCustomObjectDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
