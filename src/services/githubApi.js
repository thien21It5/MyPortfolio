export const fetchGithubRepos = async () => {
  const orgs = ["Org-KoraStudyWeb", "A0722i1-Org", "Org-KoreaLearningApp"];

  try {
    const fetchPromises = orgs.map(async (org) => {
      const response = await fetch(
        `https://api.github.com/users/${org}/repos?sort=updated`,
      );
      if (!response.ok) {
        console.warn(`Failed to fetch repos for ${org}`);
        return [];
      }
      return response.json();
    });

    const results = await Promise.all(fetchPromises);
    return results.flat();
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return [];
  }
};
