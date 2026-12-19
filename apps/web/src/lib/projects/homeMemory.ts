interface HomeMemory {
  scrollY: number | null;
  activeProject: string | null;
  dealt: boolean;
}

export const homeMemory: HomeMemory = { scrollY: null, activeProject: null, dealt: false };
