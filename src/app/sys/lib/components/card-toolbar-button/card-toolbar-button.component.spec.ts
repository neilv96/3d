import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardToolbarButtonComponent } from './card-toolbar-button.component';




describe('CardToolbarButtonComponent', () => {
	let component: CardToolbarButtonComponent;
	let fixture: ComponentFixture<CardToolbarButtonComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			                                     imports: [ CardToolbarButtonComponent ]
		                                     })
		             .compileComponents();

		fixture = TestBed.createComponent(CardToolbarButtonComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component)
				.toBeTruthy();
	});
});
