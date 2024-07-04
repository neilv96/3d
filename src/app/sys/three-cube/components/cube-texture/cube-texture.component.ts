import { AfterViewInit, Component, Input, ViewChild }     from '@angular/core';
import { NgxThreeModule, ThCSS3DObject, ThGroup, ThMesh } from 'ngx-three';
import * as THREE                                         from 'three';
import { Clock }                                          from 'three';
import { CubeDissolveComponent }                          from '../cube-dissolve/cube-dissolve.component';




@Component({
	           selector   : 'app-cube-texture',
	           standalone : true,
	           imports: [ NgxThreeModule, CubeDissolveComponent ],
	           templateUrl: './cube-texture.component.html',
	           styleUrls   : ['./cube-texture.component.scss']
           })
export class CubeTextureComponent implements AfterViewInit {

	@Input() position: [ number, number, number ] = [ 0, 0, 0 ];
	@Input() cubeSize: [ number, number, number ] = [ 0, 0, 0 ];

	@Input() camera?: any;

	@Input() index: number = 0;

	@ViewChild('group') group!: ThGroup;

	@ViewChild('cube') cube!: ThMesh;
	@ViewChild('cube1') cube1!: ThMesh;
	@ViewChild('text') text!: ThCSS3DObject;

	// @ViewChild('cube2') cube2!: ThMesh;

	protected readonly THREE = THREE;
	readonly clock = new Clock(true);

	ngAfterViewInit(): void {
	}

	beforeRender() {
		// this.group.objRef?.lookAt(this.camera.objRef?.position);
		// this.group.objRef?.position.set(this.position[0],this.position[1],this.position[2]);
		this.cube.objRef?.quaternion.copy(this.camera.objRef.quaternion);
		this.cube1.objRef?.quaternion.copy(this.camera.objRef.quaternion);
		this.text.objRef?.quaternion.copy(this.camera.objRef.quaternion);

		const t = this.clock.getElapsedTime();
		// this.cube.objRef!.rotation.set(
		// 	THREE.MathUtils.lerp(this.cube.objRef!.rotation.x, Math.cos(t / 2) / 20 + 0.25, 0.1),
		// 	THREE.MathUtils.lerp(this.cube.objRef!.rotation.y, Math.sin(t / 4) / 20, 0.1),
		// 	THREE.MathUtils.lerp(this.cube.objRef!.rotation.z,Math.sin(t / 8) / 20, 0.1)
		// );
		// this.cube1.objRef!.rotation.set(
		// 		THREE.MathUtils.lerp(this.cube1.objRef!.rotation.x, Math.cos(t / 2) / 20 + 0.25, 0.1),
		// 		THREE.MathUtils.lerp(this.cube1.objRef!.rotation.y, Math.sin(t / 4) / 20, 0.1),
		// 		THREE.MathUtils.lerp(this.cube1.objRef!.rotation.z,Math.sin(t / 8) / 20, 0.1)
		// );

		this.cube.objRef!.position.setY(this.cube.objRef!.position.y + (0.00005 * (Math.sin(Math.PI * t))));
		this.cube1.objRef!.position.setY(this.cube1.objRef!.position.y + (0.00005 * (Math.sin(Math.PI * t))));
		this.text.objRef!.position.setY(this.text.objRef!.position.y + (0.00005 * (Math.sin(Math.PI * t))));

		// this.cube2.objRef?.quaternion.copy(this.camera.objRef.quaternion);
	}

	onBoxClick(boxId: number) {
		// console.log(boxId);
	}

}
