import * as THREE from "three";
import { ThreeRenderer } from "../types/core";
declare const enableSRGBColorSpace: (renderer: ThreeRenderer) => void;
declare const optimizeModelRender: (renderer: ThreeRenderer) => void;
declare const enableRealisticRender: (renderer: ThreeRenderer) => void;
declare const beautifyRender: (renderer: ThreeRenderer) => void;
declare const enableShadow: (renderer: ThreeRenderer) => void;
declare const getEnvmapFromHDRTexture: (renderer: ThreeRenderer, texture: THREE.Texture) => THREE.Texture<unknown, THREE.TextureEventMap>;
declare const getEnvmapFromScene: (renderer: ThreeRenderer, scene: THREE.Scene) => THREE.Texture<unknown, THREE.TextureEventMap>;
declare const getBaryCoord: (bufferGeometry: THREE.BufferGeometry) => void;
declare const sampleParticlesPositionFromMesh: (geometry: THREE.BufferGeometry, count?: number) => Float32Array<ArrayBuffer>;
declare const flatModel: (model: THREE.Object3D) => THREE.Object3D[];
declare const printModel: (modelParts: THREE.Object3D[], modelName?: string) => string;
declare const getViewport: (camera: THREE.Camera) => {
    width: number;
    height: number;
};
declare const getPositionCentroids: (geometry: THREE.BufferGeometry, attrName?: string, centroidName?: string) => Float32Array<ArrayBuffer>;
export interface CreatePolygonShapeConfig {
    scale: number;
}
declare const createPolygonShape: (points: THREE.Vector2[], config?: Partial<CreatePolygonShapeConfig>) => THREE.Shape;
declare const calcPerspectiveScreenSize: (targetZ: number | undefined, camera: THREE.PerspectiveCamera, aspect: number) => {
    width: number;
    height: number;
};
declare const downloadBlob: (blob: Blob, name: string) => void;
declare const getBound: (object: THREE.Object3D, precise?: boolean) => {
    boundingBox: THREE.Box3;
    center: THREE.Vector3;
    boundingSphere: THREE.Sphere;
    width: number;
    height: number;
    depth: number;
};
declare const getBoundsVertices: (bounds: THREE.Box3) => THREE.Vector3[];
declare const smoothNormal: (mesh: THREE.Mesh) => void;
declare const fixShapeGeometryUV: (mesh: THREE.Mesh) => void;
declare const saveString: (text: string, filename: string) => void;
declare const saveArrayBuffer: (buffer: ArrayBuffer, filename: string) => void;
declare const exportGLTF: (input: THREE.Object3D | THREE.Object3D[], { filename, trs, onlyVisible, binary, maxTextureSize, }?: {
    filename?: string | undefined;
    trs?: boolean | undefined;
    onlyVisible?: boolean | undefined;
    binary?: boolean | undefined;
    maxTextureSize?: number | undefined;
}) => void;
declare const sleep: (time: number) => Promise<unknown>;
declare const shuffle: ([...arr]: Iterable<any, void, undefined>) => any[];
export { enableSRGBColorSpace, optimizeModelRender, enableRealisticRender, beautifyRender, enableShadow, getEnvmapFromHDRTexture, getEnvmapFromScene, getBaryCoord, sampleParticlesPositionFromMesh, flatModel, printModel, getViewport, getPositionCentroids, createPolygonShape, calcPerspectiveScreenSize, downloadBlob, getBound, getBoundsVertices, smoothNormal, fixShapeGeometryUV, saveString, saveArrayBuffer, exportGLTF, sleep, shuffle, };
