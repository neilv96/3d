import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewContentItemComponent } from './overview-content-item.component';




describe('OverviewContentItemComponent', () => {
	let component: OverviewContentItemComponent;
	let fixture: ComponentFixture<OverviewContentItemComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			                                     imports: [ OverviewContentItemComponent ]
		                                     })
		             .compileComponents();

		fixture = TestBed.createComponent(OverviewContentItemComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
