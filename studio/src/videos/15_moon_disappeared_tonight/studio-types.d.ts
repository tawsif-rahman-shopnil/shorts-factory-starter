/// <reference types="node" />
import type {ThreeElements} from '@react-three/fiber';

// Fiber 8 declares its elements in global JSX. The installed React types use React.JSX.
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}
