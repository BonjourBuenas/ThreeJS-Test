import * as THREE from 'three'

export class Sign {
    constructor(scene, position, text) {
        this.text = text;

        const geometry = new THREE.BoxGeometry(1, 2, 0.2);
        const material = new THREE.MeshStandardMaterial({ color: 0x8B4513 });

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.copy(position);

        scene.add(this.mesh);
    }

    isPlayerNearby(playerPosition) {
        return playerPosition.distanceTo(this.mesh.position) < 5;
    }

    canInteract(player) {
        return this.isPlayerNearby(player.position)
    }

    interact(player) {

    }
}