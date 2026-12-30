// GLSL programs for the ink background. Each one fills a whole texture (or the canvas).

export const vertexShader = `#version 300 es
out vec2 uv;
void main() {
  // One triangle that covers the whole screen; needs no vertex data.
  uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`

const header = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 result;
`

/** The mouse drags the water along: full mouse speed on its path, fading out around it. */
export const stirShader = `${header}
uniform sampler2D velocity;
uniform vec2 from;
uniform vec2 to;
uniform vec2 push;
uniform float radius;
uniform float aspect;
void main() {
  vec2 scale = vec2(aspect, 1.0);
  vec2 point = (uv - from) * scale;
  vec2 path = (to - from) * scale;
  float along = clamp(dot(point, path) / max(dot(path, path), 1e-8), 0.0, 1.0);
  vec2 away = point - path * along;
  float amount = exp(-dot(away, away) / (radius * radius));
  result = vec4(mix(texture(velocity, uv).xy, push, amount), 0.0, 1.0);
}`

/** The water carries its own movement along, and slowly calms down. */
export const flowShader = `${header}
uniform sampler2D velocity;
uniform float aspect;
uniform float dt;
uniform float calming;
void main() {
  vec2 origin = uv - dt * texture(velocity, uv).xy / vec2(aspect, 1.0);
  result = vec4(texture(velocity, origin).xy * exp(-calming * dt), 0.0, 1.0);
}`

/** How much the water spins at each point. */
export const curlShader = `${header}
uniform sampler2D velocity;
uniform vec2 texel;
void main() {
  float left = texture(velocity, uv - vec2(texel.x, 0.0)).y;
  float right = texture(velocity, uv + vec2(texel.x, 0.0)).y;
  float below = texture(velocity, uv - vec2(0.0, texel.y)).x;
  float above = texture(velocity, uv + vec2(0.0, texel.y)).x;
  result = vec4(0.5 * (right - left - above + below), 0.0, 0.0, 1.0);
}`

/** Keeps small swirls alive; without this the coarse grid would smooth them away. */
export const swirlShader = `${header}
uniform sampler2D velocity;
uniform sampler2D curl;
uniform vec2 texel;
uniform float swirl;
uniform float dt;
void main() {
  float left = abs(texture(curl, uv - vec2(texel.x, 0.0)).x);
  float right = abs(texture(curl, uv + vec2(texel.x, 0.0)).x);
  float below = abs(texture(curl, uv - vec2(0.0, texel.y)).x);
  float above = abs(texture(curl, uv + vec2(0.0, texel.y)).x);
  vec2 slope = vec2(right - left, above - below);
  slope /= length(slope) + 1e-5;
  vec2 force = vec2(slope.y, -slope.x) * texture(curl, uv).x;
  result = vec4(texture(velocity, uv).xy + swirl * dt * force, 0.0, 1.0);
}`

/** Where water piles up or thins out. The window edges act as walls. */
export const divergenceShader = `${header}
uniform sampler2D velocity;
uniform vec2 texel;
void main() {
  vec2 here = texture(velocity, uv).xy;
  float left = uv.x - texel.x < 0.0 ? -here.x : texture(velocity, uv - vec2(texel.x, 0.0)).x;
  float right = uv.x + texel.x > 1.0 ? -here.x : texture(velocity, uv + vec2(texel.x, 0.0)).x;
  float below = uv.y - texel.y < 0.0 ? -here.y : texture(velocity, uv - vec2(0.0, texel.y)).y;
  float above = uv.y + texel.y > 1.0 ? -here.y : texture(velocity, uv + vec2(0.0, texel.y)).y;
  result = vec4(0.5 * (right - left + above - below), 0.0, 0.0, 1.0);
}`

/** One round of solving the pressure that evens the water out. Run many times. */
export const pressureShader = `${header}
uniform sampler2D pressure;
uniform sampler2D divergence;
uniform vec2 texel;
void main() {
  float left = texture(pressure, uv - vec2(texel.x, 0.0)).x;
  float right = texture(pressure, uv + vec2(texel.x, 0.0)).x;
  float below = texture(pressure, uv - vec2(0.0, texel.y)).x;
  float above = texture(pressure, uv + vec2(0.0, texel.y)).x;
  result = vec4((left + right + below + above - texture(divergence, uv).x) * 0.25, 0.0, 0.0, 1.0);
}`

/** Water flows from high to low pressure, so it swirls around instead of being squeezed. */
export const projectShader = `${header}
uniform sampler2D velocity;
uniform sampler2D pressure;
uniform vec2 texel;
void main() {
  float left = texture(pressure, uv - vec2(texel.x, 0.0)).x;
  float right = texture(pressure, uv + vec2(texel.x, 0.0)).x;
  float below = texture(pressure, uv - vec2(0.0, texel.y)).x;
  float above = texture(pressure, uv + vec2(0.0, texel.y)).x;
  vec2 slope = 0.5 * vec2(right - left, above - below);
  result = vec4(texture(velocity, uv).xy - slope, 0.0, 1.0);
}`

/**
 * The heart of the effect. For every point we remember how far away its ink came from.
 * The water carries these offsets along, and healing shrinks them back to zero.
 */
export const carryShader = `${header}
uniform sampler2D velocity;
uniform sampler2D offsets;
uniform float aspect;
uniform float dt;
uniform float healing;
uniform float easeTime;
uniform float creep;
void main() {
  vec2 move = dt * texture(velocity, uv).xy;
  vec2 offset = texture(offsets, uv - move / vec2(aspect, 1.0)).xy - move;
  float far = length(offset);
  float healed = min(far - healing * dt * (far / easeTime + creep), 1.0);
  result = vec4(far > 0.0 ? offset * max(healed, 0.0) / far : vec2(0.0), 0.0, 1.0);
}`

/**
 * Draws the picture through the offsets. Where the ink is folded tightly, the graphics card
 * picks a smaller, averaged copy of the picture (a mipmap), so blue and white blend.
 */
export const drawShader = `${header}
uniform sampler2D picture;
uniform sampler2D offsets;
uniform vec2 cover;
uniform float aspect;
uniform vec3 paper;
void main() {
  vec2 source = uv + texture(offsets, uv).xy / vec2(aspect, 1.0);
  vec4 ink = texture(picture, 0.5 + (source - 0.5) * cover);
  result = vec4(ink.rgb + paper * (1.0 - ink.a), 1.0);
}`
