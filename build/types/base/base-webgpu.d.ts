import * as THREE from "three/webgpu";
import type { EffectComposer } from "three-stdlib";
import { Animator, Clock, Physics, Resizer, IMouse, Keyboard } from "../components";
export interface BaseWebGPUConfig {
    hello: boolean;
    gpu: THREE.WebGPURendererParameters;
    autoAdaptMobile: boolean;
    autoRender: boolean;
}
declare class BaseWebGPU {
    camera: THREE.PerspectiveCamera | THREE.OrthographicCamera;
    scene: THREE.Scene;
    renderer: THREE.WebGPURenderer;
    container: HTMLElement;
    animator: Animator;
    composer: EffectComposer | null;
    clock: Clock;
    iMouse: IMouse;
    physics: Physics;
    resizer: Resizer;
    keyboard: Keyboard;
    constructor(sel?: string, config?: Partial<BaseWebGPUConfig>);
    init(): Promise<void>;
    addEventListeners(): void;
    update(fn: any): void;
    render(): void;
    saveScreenshot(name?: string): Promise<void>;
    destroy(): void;
}
export { BaseWebGPU };
