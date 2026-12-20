// Public URLs for everything under /public. The data files only store file names.
export const PROFILE_IMAGE = '/images/profile.webp';

export const projectImage = (slug, file) => `/images/projects/${slug}/${file}`;
export const certificateImage = (file) => (file.startsWith('http') ? file : `/images/certificates/${file}`);
export const badgeImage = (file) => `/images/badges/leetcode/${file}`;
