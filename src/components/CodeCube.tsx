import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Text, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function CodeCube() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.y = time * 0.3;
  });

  const techStack = [
    { label: 'React', pos: [0, 0, 1.1] },
    { label: 'TS', pos: [0, 0, -1.1] },
    { label: 'Vite', pos: [1.1, 0, 0] },
    { label: 'Node', pos: [-1.1, 0, 0] },
    { label: '3D', pos: [0, 1.1, 0] },
    { label: 'Web', pos: [0, -1.1, 0] },
  ];

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <group>
        <Box args={[2, 2, 2]} ref={meshRef}>
          <MeshDistortMaterial
            color="#0C73EB"
            speed={2}
            distort={0.1}
            wireframe
          />
        </Box>
        
        {techStack.map((tech, idx) => (
          <group key={idx} position={new THREE.Vector3(...tech.pos as [number, number, number])}>
            <Text
              fontSize={0.2}
              color="#00FF41"
              anchorX="center"
              anchorY="middle"
              font="https://fonts.gstatic.com/s/robotomono/v12/L0x5DF4xlVMF-BfR8bXMIjhLq38.woff2"
            >
              {tech.label}
            </Text>
          </group>
        ))}

        <mesh scale={1.5}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#00FF41" wireframe opacity={0.3} transparent />
        </mesh>
      </group>
    </Float>
  );
}
