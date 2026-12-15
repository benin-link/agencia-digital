"use client";

import { Component, type ReactNode } from "react";

/** Si la scène 3D échoue (WebGL refusé, mémoire), on prévient le parent pour qu'il affiche l'image fixe, sans casser la page. */
export class Garde extends Component<{ children: ReactNode; onErreur: () => void }, { erreur: boolean }> {
  state = { erreur: false };
  static getDerivedStateFromError() {
    return { erreur: true };
  }
  componentDidCatch() {
    this.props.onErreur();
  }
  render() {
    return this.state.erreur ? null : this.props.children;
  }
}
