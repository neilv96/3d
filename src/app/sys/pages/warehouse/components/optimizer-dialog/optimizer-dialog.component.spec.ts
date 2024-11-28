import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OptimizerDialogComponent } from './optimizer-dialog.component';

describe('OptimizerDialogComponent', () => {
  let component: OptimizerDialogComponent;
  let fixture: ComponentFixture<OptimizerDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OptimizerDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OptimizerDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
