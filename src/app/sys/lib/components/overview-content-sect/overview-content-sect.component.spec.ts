import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OverviewContentSectComponent } from './overview-content-sect.component';




describe('OverviewContentSectComponent', () => {
	let component: OverviewContentSectComponent;
	let fixture: ComponentFixture<OverviewContentSectComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			                                     imports: [ OverviewContentSectComponent ]
		                                     })
		             .compileComponents();

		fixture = TestBed.createComponent(OverviewContentSectComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
