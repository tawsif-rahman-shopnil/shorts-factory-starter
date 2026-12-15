/// <reference types="node" />
import type {ThreeElements} from '@react-three/fiber';

// The studio has Fiber 8 with React 19's scoped JSX declarations.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}
