import * as THREE from 'three'

export class Player{

    constructor(scene){

        const geometry = new THREE.BoxGeometry(1,2,1)

        const material = new THREE.MeshStandardMaterial({
            color:0xff4444
        })

        this.mesh = new THREE.Mesh(geometry,material)

        this.mesh.position.y = 1

        scene.add(this.mesh)

        this.speed = 5

    }

    update(delta,input){

        if(input.keys["KeyW"])
            this.mesh.position.z -= this.speed*delta

        if(input.keys["KeyS"])
            this.mesh.position.z += this.speed*delta

        if(input.keys["KeyA"])
            this.mesh.position.x -= this.speed*delta

        if(input.keys["KeyD"])
            this.mesh.position.x += this.speed*delta

    }

}