import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThreeTelstraComponent } from './three-telstra.component';




describe('ThreeTelstraComponent', () => {
	let component: ThreeTelstraComponent;
	let fixture: ComponentFixture<ThreeTelstraComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			                                     imports: [ ThreeTelstraComponent ]
		                                     })
		             .compileComponents();

		fixture = TestBed.createComponent(ThreeTelstraComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component)
				.toBeTruthy();
	});
});
