import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForceDirectedChartComponent } from './force-directed-chart.component';

describe('ForceDirectedChartComponent', () => {
  let component: ForceDirectedChartComponent;
  let fixture: ComponentFixture<ForceDirectedChartComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ForceDirectedChartComponent]
    });
    fixture = TestBed.createComponent(ForceDirectedChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
