import * as THREE from 'three'

const DEFAULT_SPEED = 10
const SPRINT_SPEED = 18
const GRAVITY = 10

export class Player{

    constructor(scene){
        this.root = new THREE.Object3D();
        scene.add(this.root);

        this.setupMesh()

        this.walkTime = 0;
        this.speed = DEFAULT_SPEED
    }

    update(delta,input){

        let moving = false;

        if (input.keys["KeyW"]) {
            this.root.position.z -= this.speed * delta;
            moving = true;
        }

        if (input.keys["KeyS"]) {
            this.root.position.z += this.speed * delta;
            moving = true;
        }

        if (input.keys["KeyA"]) {
            this.root.position.x -= this.speed * delta;
            moving = true;
        }

        if (input.keys["KeyD"]) {
            this.root.position.x += this.speed * delta;
            moving = true;
        }

        if(input.keys["ShiftLeft"])
            this.speed = SPRINT_SPEED
        else this.speed = DEFAULT_SPEED

        if(input.keys["Space"])
            this.root.position.y += this.speed*delta
        else this.root.position.y = Math.max(this.root.position.y - GRAVITY*delta, 0)


        if (moving) {
            this.walkTime += delta * this.speed * 2;

            this.mesh.position.y =
                Math.abs(Math.sin(this.walkTime)) * 0.3;
        } else {
            this.mesh.position.y = 0;
        }
    }

    setupMesh() {
        const geometry = new THREE.CapsuleGeometry( 1, 2, 4, 17, 1 )

        const material = new THREE.MeshStandardMaterial({
            color:0xff4444
        })

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.y = 4
        this.root.add(this.mesh);
    }
}