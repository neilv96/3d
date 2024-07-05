import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreeRelationshipChartComponent } from './three-relationship-chart.component';

describe('ThreeRelationshipChartComponent', () => {
  let component: ThreeRelationshipChartComponent;
  let fixture: ComponentFixture<ThreeRelationshipChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThreeRelationshipChartComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ThreeRelationshipChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
