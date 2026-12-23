// Global type declarations for the application

declare global {
  interface Window {
    homeScrollToSection?: (sectionId: string) => void;
  }
}

export {};
