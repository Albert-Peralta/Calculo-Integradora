import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0B6E4F"); // Verde UTEZ

const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

// ---- FIGURA ORIGINAL (CUBO) ----
const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0x011f01 } );
const cube = new THREE.Mesh( geometry, material );
cube.position.x = -3;
scene.add( cube );

// ---- FIGURA (TOROIDE / DONUT) ----
const torusGeometry = new THREE.TorusGeometry( 1, 0.3, 16, 100 );
const torusMaterial = new THREE.MeshBasicMaterial({ color: 0xff8800 });
const torus = new THREE.Mesh( torusGeometry, torusMaterial );
torus.position.x = 0;
scene.add( torus );

// ---- FIGURA (OCTAEDRO) ----
const octaGeometry = new THREE.OctahedronGeometry( 1 );
const octaMaterial = new THREE.MeshBasicMaterial({ color: 0x0066ff });
const octahedron = new THREE.Mesh( octaGeometry, octaMaterial );
octahedron.position.x = 3;
scene.add( octahedron );


// ----------------------
//   ESTO ES LO NUEVO
// ----------------------

// GRID
const grid = new THREE.GridHelper(20, 20);
scene.add(grid);

// EJES X, Y, Z
const axes = new THREE.AxesHelper(5);
scene.add(axes);

// FLECHAS
const arrowX = new THREE.ArrowHelper(
  new THREE.Vector3(1, 0, 0),
  new THREE.Vector3(0, 0, 0),
  5,
  0xff0000
);
const arrowY = new THREE.ArrowHelper(
  new THREE.Vector3(0, 1, 0),
  new THREE.Vector3(0, 0, 0),
  5,
  0x00ff00
);
const arrowZ = new THREE.ArrowHelper(
  new THREE.Vector3(0, 0, 1),
  new THREE.Vector3(0, 0, 0),
  5,
  0x0000ff
);

scene.add(arrowX, arrowY, arrowZ);


// POSICIÓN DE CÁMARA
camera.position.z = 8;


function animate() {

  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  torus.rotation.x += 0.01;
  torus.rotation.y += 0.01;

  octahedron.rotation.x += 0.01;
  octahedron.rotation.y += 0.01;

  renderer.render( scene, camera );
}
