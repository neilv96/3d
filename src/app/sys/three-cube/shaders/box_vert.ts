//FUNCTIONS:
//
// 1 - Uses a controlled variable (uTime) to move meshes away form its original position in the direction of normal
// 2 - Same as above, except use trigonometric functions to "circle" around original position

export const boxVert = `
uniform vec2 uFrequency;
uniform float uTime;
varying vec2 vUv;
varying float vElevation;

void main()
{
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
    vUv = uv;
}
    `;
