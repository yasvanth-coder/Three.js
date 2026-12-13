import * as THREE from 'three';
const w= window.innerWidth;
const h= window.innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 10);//field of view, aspect ratio, near clipping plane, far clipping plane
camera.position.z = 2;

const scene = new THREE.Scene();
const geo=new THREE.IcosahedronGeometry(1, 2);
const mat = new THREE.MeshPhongMaterial({ 
    color: 0x808080,
    flatShading: true,
    specular: 0xffffff,
    shininess: 80,
 });

const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

const wireMat = new THREE.MeshBasicMaterial({
     color: 0x000000,
     wireframe: true });
const wireMesh = new THREE.Mesh(geo, wireMat);
mesh.add(wireMesh);
const light = new THREE.HemisphereLight(0x0099ff, 0xaa5500, 2);
scene.add(light);
const keyLight = new THREE.DirectionalLight(0xffffff, 2);
keyLight.position.set(3, 3, 5);
scene.add(keyLight);

window.addEventListener('pointermove', (event) => {
    const x = (event.clientX / window.innerWidth) * 2 - 1;
    const y = 1 - (event.clientY / window.innerHeight) * 2;
    light.position.set(x, y, 1);
});

function animate(t=0){
    requestAnimationFrame(animate);
    mesh.rotation.y = t/1000;
    renderer.render(scene, camera);
}
animate();