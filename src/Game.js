import * as THREE from 'three'

import { InputManager } from './input/InputManager'
import { Player } from './entities/Player'

export class Game {

    constructor() {

        this.scene = new THREE.Scene()
        this.scene.background = new THREE.Color(0x87ceeb)

        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        )

        this.camera.position.set(0,5,10)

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

        ground.rotation.x = -Math.PI/2

        this.scene.add(ground)

    }

    animate = () => {

        requestAnimationFrame(this.animate)

        const delta = this.clock.getDelta()

        this.player.update(delta,this.input)

        this.camera.position.lerp(
            new THREE.Vector3(
                this.player.mesh.position.x,
                5,
                this.player.mesh.position.z+8
            ),
            0.1
        )

        this.camera.lookAt(this.player.mesh.position)

        this.renderer.render(this.scene,this.camera)

    }

    onResize(){

        this.camera.aspect = window.innerWidth/window.innerHeight

        this.camera.updateProjectionMatrix()

        this.renderer.setSize(window.innerWidth,window.innerHeight)

    }

}