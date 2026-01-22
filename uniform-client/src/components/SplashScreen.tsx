
// src/components/SplashScreen.tsx
import { useMemo } from 'react';
import './splash.css';
import logoUrl from '../assets/Logo_Claim A4_RGB_Green.svg'; 

type Variant = 'shimmer' | 'pulse' | 'dots' | 'auto';

function pickVariantAuto(): Exclude<Variant, 'auto'> {
    const VARIANTS: Exclude<Variant, 'auto'>[] = ['shimmer', 'pulse', 'dots'];
    const KEY = 'splash_variant_index';
    const cur = Number(localStorage.getItem(KEY) ?? -1);
    const next = (isNaN(cur) ? -1 : cur) + 1;
    const v = VARIANTS[next % VARIANTS.length];
    localStorage.setItem(KEY, String(next % VARIANTS.length));
    return v;
}

export default function SplashScreen({
    variant = 'auto',
    title = 'Uniform Management',
    subtitle = 'Đang khởi tạo…',
}: {
    variant?: Variant;
    title?: string;
    subtitle?: string;
}) {
    const envVariant = (import.meta as any).env?.VITE_SPLASH_VARIANT as Variant | undefined;
    const v = useMemo<Exclude<Variant, 'auto'>>(() => {
        const selected = envVariant ?? variant;
        return selected === 'auto' ? pickVariantAuto() : selected;
    }, [envVariant, variant]);

    return (
        <div className="splash-root" role="dialog" aria-label="Đang khởi tạo ứng dụng">
            <div className="splash-float" />
            <div className="splash-card">
                {/* Logo breathing */}

                <div className="splash-logo-wordmark breathing">
                    <img src={logoUrl} alt="Company logo" loading="eager" decoding="async" />
                </div>


                <div className="splash-title">{title}</div>
                <div className="splash-subtitle">{subtitle}</div>

                {/* 3 kiểu progress */}
                {v === 'shimmer' && (
                    <div
                        className="splash-progress splash-progress--shimmer"
                        role="progressbar"
                        aria-busy="true"
                        aria-label="Đang tải"
                    />
                )}

                {v === 'pulse' && (
                    <div
                        className="splash-progress splash-progress--pulse"
                        role="progressbar"
                        aria-busy="true"
                        aria-label="Đang tải"
                    >
                        <div className="bar" />
                    </div>
                )}

                {v === 'dots' && (
                    <div className="splash-dots" aria-busy="true" aria-label="Đang tải">
                        <span className="splash-dot" />
                        <span className="splash-dot" />
                        <span className="splash-dot" />
                    </div>
                )}
            </div>
        </div>
    );
}
