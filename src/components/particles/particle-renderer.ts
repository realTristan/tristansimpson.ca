import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shaders";
import { createSprite, type SpriteStop } from "./sprite";
import { createPointBuffer, createProgram, uploadTexture } from "./webgl";

const MIN_PIXEL_RATIO = 1;
const MAX_PIXEL_RATIO = 1.5;

export interface ParticleStyle {
  size: number;
  opacity: number;
  /** Anything fainter than this isn't drawn. */
  minAlpha: number;
  spriteStops: SpriteStop[];
}

export interface Camera {
  distance: number;
  /** Vertical field of view, in degrees. */
  fieldOfView: number;
}

/** Where the whole cloud of particles sits. Angles are in radians. */
export interface Placement {
  x?: number;
  y?: number;
  tilt?: number;
  spin?: number;
}

/** Turns around the y axis, then around the x axis. */
function rotationMatrix(tilt: number, spin: number) {
  const [cosTilt, sinTilt] = [Math.cos(tilt), Math.sin(tilt)];
  const [cosSpin, sinSpin] = [Math.cos(spin), Math.sin(spin)];

  // WebGL reads a matrix one column at a time
  return [
    [cosSpin, sinTilt * sinSpin, -cosTilt * sinSpin],
    [0, cosTilt, sinTilt],
    [sinSpin, -sinTilt * cosSpin, cosTilt * cosSpin],
  ].flat();
}

function clampedPixelRatio() {
  return Math.min(Math.max(window.devicePixelRatio, MIN_PIXEL_RATIO), MAX_PIXEL_RATIO);
}

/** Draws glowing points. Small enough that pages don't need a 3D engine for a background. */
export class ParticleRenderer {
  private readonly program: WebGLProgram;

  private readonly colorBuffer: WebGLBuffer;

  private readonly positionBuffer: WebGLBuffer;

  private readonly sprite: WebGLTexture;

  private readonly focalLength: number;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly gl: WebGL2RenderingContext,
    private readonly style: ParticleStyle,
    camera: Camera,
    colors: Float32Array,
  ) {
    this.program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
    this.focalLength = 1 / Math.tan((camera.fieldOfView * Math.PI) / 360);

    this.colorBuffer = createPointBuffer(gl, this.program, "color");
    this.positionBuffer = createPointBuffer(gl, this.program, "position");

    gl.bindBuffer(gl.ARRAY_BUFFER, this.colorBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, colors, gl.STATIC_DRAW);

    this.sprite = uploadTexture(gl, createSprite(style.spriteStops));

    // Overlapping points add up to a brighter glow
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);

    gl.useProgram(this.program);
    gl.uniform1f(this.uniform("opacity"), style.opacity);
    gl.uniform1f(this.uniform("minAlpha"), style.minAlpha);
    gl.uniform1f(this.uniform("cameraDistance"), camera.distance);

    this.resize();
  }

  resize() {
    const { canvas, gl, focalLength } = this;
    const { clientWidth, clientHeight } = canvas;
    const pixelRatio = clampedPixelRatio();
    const aspect = clientWidth / Math.max(clientHeight, 1);

    canvas.width = Math.floor(clientWidth * pixelRatio);
    canvas.height = Math.floor(clientHeight * pixelRatio);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(this.uniform("focalLength"), focalLength / aspect, focalLength);
    gl.uniform1f(
      this.uniform("pointScale"),
      (this.style.size * pixelRatio * clientHeight) / 2,
    );
  }

  draw(positions: Float32Array, { x = 0, y = 0, tilt = 0, spin = 0 }: Placement) {
    const { gl } = this;

    gl.uniform2f(this.uniform("offset"), x, y);
    gl.uniformMatrix3fv(this.uniform("rotation"), false, rotationMatrix(tilt, spin));

    gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, positions.length / 3);
  }

  /** Frees the graphics memory. */
  dispose() {
    const { gl } = this;

    gl.deleteTexture(this.sprite);
    gl.deleteBuffer(this.colorBuffer);
    gl.deleteBuffer(this.positionBuffer);
    gl.deleteProgram(this.program);
  }

  private uniform(name: string) {
    return this.gl.getUniformLocation(this.program, name);
  }
}
