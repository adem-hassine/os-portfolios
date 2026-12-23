export async function loadProjectReadme(projectId: string) {
  try {
    const module = await import(`../projects/readme/${projectId}.md?raw`);
    return module.default;
  } catch (error) {
    console.warn("README not found for project:", projectId);
    return "";
  }
}