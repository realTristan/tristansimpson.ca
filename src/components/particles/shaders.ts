export const VERTEX_SHADER = `#version 300 es
in vec3 position;
in vec3 color;

uniform mat3 rotation;
uniform vec2 offset;
uniform float cameraDistance;
uniform vec2 focalLength;
uniform float pointScale;

out vec3 pointColor;

const float NEAR = 0.1;
const float FAR = 1000.0;

void main() {
  vec3 view = rotation * position + vec3(offset, -cameraDistance);
  float depth = (view.z * (NEAR + FAR) + 2.0 * NEAR * FAR) / (NEAR - FAR);

  pointColor = color;
  gl_Position = vec4(view.xy * focalLength, depth, -view.z);
  gl_PointSize = pointScale / -view.z;
}
`;

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec3 pointColor;

uniform sampler2D sprite;
uniform float opacity;
uniform float minAlpha;

out vec4 result;

void main() {
  float alpha = texture(sprite, gl_PointCoord).a * opacity;

  if (alpha < minAlpha) {
    discard;
  }

  result = vec4(pointColor, alpha);
}
`;
