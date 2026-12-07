"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Ponto único de registro do GSAP. Importe sempre daqui para garantir que os
 * plugins estejam registrados antes do primeiro uso.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, useGSAP);

  /* saída longa e macia — a curva "Apple" */
  CustomEase.create("apple", "0.16,1,0.3,1");
  /* abertura de diafragma: começa contida e abre de uma vez */
  CustomEase.create("iris", "0.7,0,0.2,1");

  // barra de endereço do celular aparecendo/sumindo não recalcula tudo
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out" });

  if (process.env.NODE_ENV !== "production") {
    Object.assign(window, { gsap, ScrollTrigger });
  }
}

export { gsap, ScrollTrigger, SplitText, Flip, CustomEase, useGSAP };
