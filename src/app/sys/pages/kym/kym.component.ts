import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { NgxThreeModule, ThMesh, ThObject3D }  from 'ngx-three';
import * as THREE                              from 'three';
import { GLTF }                                from 'three/examples/jsm/loaders/GLTFLoader';
import { AnimationMixer, LoopOnce, Mesh }      from 'three';
import { kym_vertex }                          from './shaders/kym_vertex';
import { kym_fragment }                        from './shaders/kym_fragment';




@Component({
	           selector   : 'app-kym',
	           templateUrl: './kym.component.html',
	           styleUrls  : [ './kym.component.scss' ],
	           standalone     : true,
	           imports        : [ NgxThreeModule ]
           })
export class KymComponent implements AfterViewInit {

	protected readonly Math = Math;

	@ViewChild('kym') kym!: ThObject3D;

	uniformTime: number = 0;

	shaderMaterial = new THREE.ShaderMaterial({
		                                          vertexShader: kym_vertex,
		                                          uniforms    : {
			                                          time: {value: this.uniformTime}  // Initial time value
		                                          }
	                                          });

	public ngAfterViewInit() {
	}

	objInit(gltf: GLTF) {

		gltf.scene.traverse(x => {
			if ((x as Mesh).isMesh) {
				if ((<THREE.Mesh> x).name === 'Head') {
					//@ts-ignore
					(<THREE.Mesh> x).material.onBeforeCompile = (shader) => {
						shader.vertexShader = `
						${shader.vertexShader}
						`.replace(`#include <begin_vertex>`, `#include <begin_vertex> 
	vec3 newPosition = vec3(position.x,position.y + 10.0, position.z);
	gl_Position = projectionMatrix * modelViewMatrix * vec4( newPosition, 1.0 );`  );
					};
				}
			}
		});
	};

	timeFunc() {

		this.uniformTime += 0.01;
		setTimeout(() => this.timeFunc(), 2000);
	}
}


