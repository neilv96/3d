import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { NgxThreeModule, ThMesh }              from 'ngx-three';
import * as THREE                              from 'three';
import { boxVert }                             from './shaders/box_vert';
import { boxFrag }                             from './shaders/box_frag';
import { GUI }                                 from 'dat.gui';




@Component({
	           selector   : 'app-sandbox-three',
	           templateUrl: './sandbox-three.component.html',
	           styleUrls  : [ './sandbox-three.component.scss' ],
	           standalone : true,
	           imports    : [ NgxThreeModule ]
           })
export class SandboxThreeComponent implements AfterViewInit {

	@ViewChild('box') box!: ThMesh;

	time: number = 0;

	newTime = {time: 2};

	type = {
		type: '123'
	}

	sMaterial = new THREE.ShaderMaterial({
		                                     uniforms      : {
			                                     uTime: {
				                                     value: this.time
			                                     }
		                                     },
		                                     vertexShader  : boxVert,
		                                     fragmentShader: boxFrag,
		                                     side          : THREE.DoubleSide,
		                                     wireframe     : false,
		                                     transparent   : true,
	                                     });

	constructor() {
		this.initGUI();

	}

	ngAfterViewInit() {
		console.log(this.box.geometry);
	}

	initGUI() {
		const gui = new GUI();
		const cubeFolder = gui.addFolder('Model Selector');
		cubeFolder.add(this.newTime, 'time', 0, 20)


	}

	beforeRender() {
		this.newTime.time -= 0.00;
		//@ts-ignore
		this.box.objRef!.material.uniforms.uTime.value = this.newTime.time;

	}
}
