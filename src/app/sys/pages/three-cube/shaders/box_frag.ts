export const boxFrag = `

uniform vec4 uColor;
uniform float uBorder;
uniform float uTime;
uniform float uFreq;
uniform sampler2D uTexture;
uniform sampler2D uNoiseTexture;

varying vec2 vUv;



void main()
{
    float limit = 1.0-abs(2.0*fract(uFreq*uTime) - 1.0);

       vec4 textureColor = uColor;
       vec4 borderColor = uColor;

    float level = texture2D(uNoiseTexture, vUv).z;

    if (level > limit - uBorder && level < limit) {
        gl_FragColor = borderColor * textureColor.a;
    } else {
        gl_FragColor = textureColor * step(limit, level);
    }
}
      `;