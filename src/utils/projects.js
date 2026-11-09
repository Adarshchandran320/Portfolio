/**
 * Helper utilities for querying, filtering, and sorting projects.
 * Reusable across Home and Projects pages.
 */

/**
 * Validates whether data is real and not a TODO placeholder or null/empty.
 * @param {any} value
 * @returns {boolean}
 */
export function isRealData(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length > 0 && !trimmed.toUpperCase().includes('TODO');
  }
  if (Array.isArray(value)) {
    return value.length > 0 && value.some((item) => isRealData(item));
  }
  if (typeof value === 'object') {
    return Object.keys(value).length > 0 && Object.values(value).some((v) => isRealData(v));
  }
  return true;
}

/**
 * Filter and sort visible projects for /projects index.
 * Criteria: caseStudy is not false OR has links (liveUrl / githubUrl).
 * Sorted by date (newest first). Projects with date null go last in original file order.
 * @param {Array} projects
 * @returns {Array}
 */
export function getVisibleProjects(projects) {
  if (!Array.isArray(projects)) return [];

  const eligible = projects.filter((project) => {
    const hasCaseStudy = project.caseStudy !== false;
    const hasLinks = Boolean(
      (isRealData(project.liveUrl) && project.liveUrl) || 
      (isRealData(project.githubUrl) && project.githubUrl)
    );
    return hasCaseStudy || hasLinks;
  });

  // Separate dated and undated projects
  const dated = [];
  const undated = [];

  eligible.forEach((project) => {
    if (project.date && isRealData(project.date)) {
      dated.push(project);
    } else {
      undated.push(project);
    }
  });

  // Sort dated newest first
  dated.sort((a, b) => new Date(b.date) - new Date(a.date));

  // Undated go last in file order
  return [...dated, ...undated];
}

/**
 * Filter and sort featured projects for Home page.
 * @param {Array} projects - List of all project objects from src/data/projects.js
 * @param {number} limit - Maximum number of projects to return (default: 4)
 * @returns {Array} Filtered and sorted featured projects
 */
export function getFeaturedProjects(projects, limit = 4) {
  if (!Array.isArray(projects)) return [];

  const featured = projects.filter((project) => project.featured === true);

  const dated = [];
  const undated = [];

  featured.forEach((project) => {
    if (project.date && isRealData(project.date)) {
      dated.push(project);
    } else {
      undated.push(project);
    }
  });

  dated.sort((a, b) => new Date(b.date) - new Date(a.date));

  return [...dated, ...undated].slice(0, limit);
}

/**
 * Find project by slug
 * @param {Array} projects 
 * @param {string} slug 
 * @returns {Object|undefined}
 */
export function getProjectBySlug(projects, slug) {
  if (!Array.isArray(projects) || !slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

/**
 * Check if a project can be viewed as a case study.
 * Must exist and not have caseStudy: false.
 * @param {Object} project
 * @returns {boolean}
 */
export function isCaseStudyAccessible(project) {
  return Boolean(project && project.caseStudy !== false);
}

/**
 * Get distinct stack tags from projects list.
 * @param {Array} projects
 * @returns {Array<string>}
 */
export function getUniqueStackTags(projects) {
  if (!Array.isArray(projects)) return [];
  const tagSet = new Set();
  projects.forEach((project) => {
    if (Array.isArray(project.stack)) {
      project.stack.forEach((tag) => {
        if (tag && typeof tag === 'string' && isRealData(tag)) {
          tagSet.add(tag.trim());
        }
      });
    }
  });
  return Array.from(tagSet).sort();
}

/**
 * Filter a list of projects by stack tag.
 * @param {Array} projects
 * @param {string} selectedTag - 'All' or specific tag
 * @returns {Array}
 */
export function filterProjectsByTag(projects, selectedTag) {
  if (!Array.isArray(projects)) return [];
  if (!selectedTag || selectedTag === 'All') return projects;
  return projects.filter(
    (p) => Array.isArray(p.stack) && p.stack.includes(selectedTag)
  );
}

/**
 * Get previous and next project from the sorted visible list.
 * @param {Array} projects
 * @param {string} currentSlug
 * @returns {{ prevProject: Object|null, nextProject: Object|null }}
 */
export function getAdjacentProjects(projects, currentSlug) {
  const visible = getVisibleProjects(projects).filter(
    (p) => p.caseStudy !== false
  );
  const index = visible.findIndex((p) => p.slug === currentSlug);

  if (index === -1) {
    return { prevProject: null, nextProject: null };
  }

  const prevProject = index > 0 ? visible[index - 1] : null;
  const nextProject = index < visible.length - 1 ? visible[index + 1] : null;

  return { prevProject, nextProject };
}
