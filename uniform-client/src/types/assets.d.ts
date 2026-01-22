
// src/types/assets.d.ts

// Import SVG dạng URL (mặc định của Vite)
declare module '*.svg' {
    const src: string;
    export default src;
}

// Nếu sau này bạn dùng SVGR (?react) để import SVG như React component:
declare module '*.svg?react' {
    import * as React from 'react';
    const ReactComponent: React.FC<React.SVGProps<SVGSVGElement> & { title?: string }>;
    export default ReactComponent;
}

// Các định dạng ảnh khác (nếu dùng)
declare module '*.png' { const src: string; export default src; }
declare module '*.jpg' { const src: string; export default src; }
declare module '*.jpeg' { const src: string; export default src; }
declare module '*.gif' { const src: string; export default src; }
declare module '*.webp' { const src: string; export default src; }
