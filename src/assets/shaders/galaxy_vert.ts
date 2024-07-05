export const galaxy_vert = `
uniform float time;
uniform vec4 resolution;
uniform vec3 uColor;
uniform sampler2D uTexture;
varying vec2 vUv;
varying vec3 vPosition;
float PI = 3.14159265;

void main() {

    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
    vUv = uv;
    vPos = position;
}

`;
