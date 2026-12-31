/**
 * Shared ScrollBus synchronizing Lenis smooth scrolling with
 * canvas/shader animation loops and GSAP ScrollTrigger on a single frame.
 */

export interface ScrollState {
  scrollY: number;
  limit: number;
  progress: number;
  velocity: number;
}

type ScrollListener = (state: ScrollState) => void;

class ScrollBus {
  private state: ScrollState = {
    scrollY: 0,
    limit: 1,
    progress: 0,
    velocity: 0,
  };
  private listeners = new Set<ScrollListener>();

  public update(partial: ScrollState): void {
    this.state = partial;
    this.listeners.forEach((fn) => fn(this.state));
  }

  public getState(): ScrollState {
    return this.state;
  }

  public subscribe(listener: ScrollListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export const scrollBus = new ScrollBus();
