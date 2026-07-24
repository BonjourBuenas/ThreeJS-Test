import * as THREE from 'three'

import { InputManager } from './input/InputManager'
import { Player } from './entities/Player'
import { Sign } from './entities/Sign'
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";


    
export class Game {

    constructor() {

        this.scene = new THREE.Scene()
        this.scene.background = new THREE.Color(0x87ceeb)



        this.renderer = new THREE.WebGLRenderer({
            antialias:true
        })

        this.renderer.setSize(window.innerWidth,window.innerHeight)

        document.body.appendChild(this.renderer.domElement)

        this.clock = new THREE.Clock()

        this.input = new InputManager()

        this.createLights()
        this.createGround()

        this.player = new Player(this.scene)
        this.sign = new Sign(
            this.scene,
            new THREE.Vector3(10, 1, 5),
            "Welcome to the village!"
        );

        this.interactables = [this.sign]

        this.camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
        )


        this.player.root.add(this.camera)

        this.camera.position.set(0,5,16)

        const loader = new GLTFLoader();

loader.load(
  "src/assets/technimount.glb", // Path to your .glb file
  (gltf) => {
    const model = gltf.scene;

    model.position.set(0, 0, 0);
    model.scale.set(20, 20, 20);
    model.rotation.y = -Math.PI/4;

    this.scene.add(model);
  },
  (xhr) => {
    console.log(`${(xhr.loaded / xhr.total) * 100}% loaded`);
  },
  (error) => {
    console.error("Failed to load model:", error);
  }
);

        window.addEventListener('resize',()=>this.onResize())

        this.animate()
    }

    createLights(){

        const ambient = new THREE.AmbientLight(0xffffff,1)

        this.scene.add(ambient)

        const sun = new THREE.DirectionalLight(0xffffff,2)

        sun.position.set(10,20,10)

        this.scene.add(sun)

    }

    createGround(){

        const geometry = new THREE.PlaneGeometry(100,100)

        const material = new THREE.MeshStandardMaterial({
            color:0x55aa55
        })

        const ground = new THREE.Mesh(geometry,material)

        ground.position.y = -2
        ground.rotation.x = -Math.PI/2

        this.scene.add(ground)

    }

    showPrompt(text) {
        console.log(text)
    }

    hidePrompt() {
    }



    animate = () => {

        requestAnimationFrame(this.animate)

        const delta = this.clock.getDelta()

        for (const object of this.interactables) {
            if (object.canInteract(this.player.root)) {
                this.showPrompt("Press E");

                if (this.input.keys["KeyE"]) {
                    object.interact(this.player);
                }
            }
        }

        this.player.update(delta,this.input)

        this.renderer.render(this.scene,this.camera)

        

    }

    onResize(){

        this.camera.aspect = window.innerWidth/window.innerHeight

        this.camera.updateProjectionMatrix()

        this.renderer.setSize(window.innerWidth,window.innerHeight)

    }



}