'use client';

import type React from 'react';

import { useRef } from 'react';
import { gsap, prefersReducedMotion, registerGsap, useGSAP } from '@/lib/gsap-register';

registerGsap();

const ROTULOS = {
  envolvidos: 'Pessoas envolvidas',
  individuais: 'Relatos individuais',
  danos: 'Danos da ocorrência',
  dinamica: 'Dinâmica da ocorrência',
  resumo: 'Resumo da ocorrência',
  relato: 'Relato policial',
  salvar: 'Finalizar ocorrência',
};

export default function PageStage({ aba, children }: { aba: string; children: React.ReactNode }) {
  const stageRef = useRef(null);

  useGSAP(
    () => {
      const el = stageRef.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 22, scale: 0.995 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: 'pmrv' }
      );

      const cards = el.querySelectorAll('.ds-card, .ds-card-danger, .estilo-glass');
      if (cards.length) {
        gsap.from(cards, {
          autoAlpha: 0,
          y: 18,
          stagger: 0.07,
          duration: 0.42,
          delay: 0.06,
          ease: 'pmrv',
        });
      }
    },
    { dependencies: [aba], scope: stageRef, revertOnUpdate: true }
  );

  return (
    <div
      ref={stageRef}
      className="page-stage"
      role="tabpanel"
      id="pmrv-tabpanel"
      aria-label={ROTULOS[aba] || 'Conteúdo da ocorrência'}
    >
      {children}
    </div>
  );
}
