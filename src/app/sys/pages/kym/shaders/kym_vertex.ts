export const kym_vertex = `

void main() {
	vec3 newPosition = vec3(position.x,position.y + 2.0, position.z);
	gl_Position = projectionMatrix * modelViewMatrix * vec4( newPosition, 1.0 );
	}
`;

