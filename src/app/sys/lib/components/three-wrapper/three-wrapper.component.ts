import { AfterViewInit, Component, Input, ViewChild } from '@angular/core';
import * as THREE                                    from 'three';
import { provideWebGLRenderer, ThObject3D, ThScene } from 'ngx-three';
import { Vector3 }                                   from 'three';




@Component({
	           selector: 'app-three-wrapper',
	           templateUrl: './three-wrapper.component.html',
	           styleUrls: [ './three-wrapper.component.scss' ],
	           providers  : [ provideWebGLRenderer({antialias: true}) ]


})
export class ThreeWrapperComponent implements AfterViewInit {

	@Input() lights: THREE.Light[] = [];
	@Input() camera: THREE.Camera = new THREE.PerspectiveCamera();
	@Input() controlProps: {
		target: Vector3
	} = {target: new THREE.Vector3(0, 0, 0)};

	@ViewChild('scene') scene!: ThScene;

	ngAfterViewInit(): void {
		this.lights.forEach(light => {
			this.scene.objRef!.add(light);
		});
	}

}
