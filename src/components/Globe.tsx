import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import ThreeGlobe from "three-globe";
import styles from "./Globe.module.css";

function showWebGLError(container: HTMLDivElement, message: string) {
    const status = document.createElement("p");
    status.className = styles.error;
    status.setAttribute("role", "status");
    status.textContent = message;
    container.appendChild(status);
    return status;
}

export default function Globe() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let renderer: THREE.WebGLRenderer;
        try {
            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        } catch (caughtError) {
            console.error("Could not initialize the interactive globe.", caughtError);
            const status = showWebGLError(
                container,
                "The interactive globe requires WebGL, which is unavailable in this browser.",
            );
            return () => status.remove();
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 1000);
        camera.position.set(0, 0, 285);

        const earth = new ThreeGlobe({ animateIn: false })
            .globeImageUrl("/earth-blue-marble.jpg")
            .showAtmosphere(true)
            .atmosphereColor("#71c9ff")
            .atmosphereAltitude(0.18);
        earth.rotation.y = -0.45;
        scene.add(earth);
        scene.add(new THREE.AmbientLight(0xd8eaff, Math.PI));

        const sunlight = new THREE.DirectionalLight(0xffffff, Math.PI * 0.6);
        sunlight.position.set(-1, 0.5, 1);
        scene.add(sunlight);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.enablePan = false;
        controls.minDistance = 125;
        controls.maxDistance = 560;
        controls.rotateSpeed = 0.6;
        controls.zoomSpeed = 0.8;

        const resizeObserver = new ResizeObserver(([entry]) => {
            if (!entry) return;
            const { width, height } = entry.contentRect;
            if (width === 0 || height === 0) return;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height, false);
        });
        resizeObserver.observe(container);

        let animationFrame = 0;
        const render = () => {
            controls.update();
            renderer.render(scene, camera);
            animationFrame = window.requestAnimationFrame(render);
        };
        render();

        return () => {
            window.cancelAnimationFrame(animationFrame);
            resizeObserver.disconnect();
            controls.dispose();
            earth._destructor();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div
            className={styles.globe}
            role="group"
            aria-label="Interactive 3D globe. Drag to rotate; scroll or pinch to zoom."
        >
            <div className={styles.canvas} ref={containerRef} />
        </div>
    );
}
