export const vertexShader = `
varying vec3 vPosition;
varying vec2 vUv;

void main() {
	vUv = uv;
	vPosition = position;

	gl_Position = projectionMatrix * modelViewMatrix * vec4(vPosition, 1.0);
}
`;
