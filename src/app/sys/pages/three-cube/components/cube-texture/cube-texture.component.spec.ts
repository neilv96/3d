import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CubeTextureComponent } from './cube-texture.component';




describe('CubeTextureComponent', () => {
	let component: CubeTextureComponent;
	let fixture: ComponentFixture<CubeTextureComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			                                     imports: [ CubeTextureComponent ]
		                                     })
		             .compileComponents();

		fixture = TestBed.createComponent(CubeTextureComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component)
				.toBeTruthy();
	});
});
