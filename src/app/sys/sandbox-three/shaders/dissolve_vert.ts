export const dissolve_vert = `

uniform float uTime;

varying vec3 vPos;
varying vec3 vNormal;
varying vec2 vUv;

varying vec4 worldPos;




void main() {
vUv = uv;
vPos = position;
vNormal = normal;

	worldPos = modelMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;