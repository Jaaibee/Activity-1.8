import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

const canvas = document.querySelector('.webgl')
const scene = new THREE.Scene()
const gui = new dat.GUI()
const geometry = new THREE.IcosahedronGeometry(1, 0)
const material = new THREE.MeshBasicMaterial({ color: 0x0088ff })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

gui.add(mesh.position, 'y', -2, 2, 0.01)
gui.add(material, 'wireframe')
gui.addColor({ color: 0x0088ff }, 'color').onChange(v => material.color.set(v))

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100)
camera.position.z = 3
scene.add(camera)
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(window.innerWidth, window.innerHeight)
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

function tick() {
  mesh.rotation.y += 0.01
  controls.update()
  renderer.render(scene, camera)
  requestAnimationFrame(tick)
}
tick()
