import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CubeDissolveComponent } from './cube-dissolve.component';




describe('CubeDissolveComponent', () => {
	let component: CubeDissolveComponent;
	let fixture: ComponentFixture<CubeDissolveComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			                                     imports: [ CubeDissolveComponent ]
		                                     })
		             .compileComponents();

		fixture = TestBed.createComponent(CubeDissolveComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component)
				.toBeTruthy();
	});
});
