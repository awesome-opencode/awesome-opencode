/**
 * Template rendering utilities for awesome-opencode
 */

const fs = require('fs');
const path = require('path');
const {literal,htmlHref,repoPresentation}=require('./presentation');

/**
 * Read the README template
 * @returns {string} Template content
 */
function readTemplate() {
  const templatePath = path.join(__dirname, '../../templates/README.template.md');
  return fs.readFileSync(templatePath, 'utf8');
}

/**
 * Replace a placeholder in the template
 * @param {string} template - Template content
 * @param {string} placeholder - Placeholder name (without braces)
 * @param {string} content - Content to insert
 * @returns {string} Updated template
 */
function replacePlaceholder(template, placeholder, content) {
  const pattern = new RegExp(`\\{\\{${placeholder}\\}\\}`, 'g');
  return template.replace(pattern, () => content);
}

/**
 * Generate HTML for a single entry
 * @param {object} entry - Parsed YAML data
 * @returns {string} HTML string for the details element
 */
function generateEntryHtml(entry) {
  const {label,badge}=repoPresentation(entry.repo);
  const badgeHtml=badge?` <img src="${badge}" height="14"/>`:'';
  return `<details>
  <summary><b>${literal(entry.name)}</b>${badgeHtml} - <i>${literal(entry.tagline)}</i></summary>
  <blockquote>
    ${literal(entry.description,{multiline:true})}
    <br><br>
    <a href="${htmlHref(entry.repo)}">🔗 <b>${label}</b></a>
  </blockquote>
</details>`;
}

/**
 * Write the final README
 * @param {string} content - Generated README content
 */
function writeReadme(content) {
  const readmePath = path.join(__dirname, '../../README.md');
  fs.writeFileSync(readmePath, content, 'utf8');
}

module.exports = { 
  readTemplate, 
  replacePlaceholder, 
  generateEntryHtml, 
  writeReadme 
};
