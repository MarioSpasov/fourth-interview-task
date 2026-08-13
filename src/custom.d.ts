// Allow importing CSS and common static assets in TypeScript files
// Generic side-effect imports (e.g. `import './HourlyDetails.css'`)
declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}
declare module "*.scss" {
  const content: { [className: string]: string };
  export default content;
}
declare module "*.sass" {
  const content: { [className: string]: string };
  export default content;
}
declare module "*.less" {
  const content: { [className: string]: string };
  export default content;
}
declare module "*.styl" {
  const content: { [className: string]: string };
  export default content;
}

// Static assets
declare module "*.png";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.svg";
declare module "*.gif";

export {};
