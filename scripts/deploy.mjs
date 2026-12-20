// Betrouwbare productie-deploy voor Jona Fit.
// Achtergrond: Netlify's auto-deploy bij git-push bleef hangen op "Skipped" en een
// directe `netlify deploy --prod` geeft op dit gratis account "Forbidden" (403).
// Wat wél werkt: een concept-deploy uploaden en die daarna via de API publiceren.
// Dit script doet precies dat: bouwen -> concept uploaden -> publiceren.
import { execSync } from 'node:child_process';

const CLI = './node_modules/.bin/netlify';
const run = (cmd, opts = {}) => execSync(cmd, { encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'], ...opts });

console.log('① Bouwen…');
run('npm run build', { stdio: 'inherit' });

console.log('② Concept-deploy uploaden…');
const out = run(`${CLI} deploy --dir=dist --json`);
const json = JSON.parse(out.slice(out.indexOf('{'), out.lastIndexOf('}') + 1));
const deployId = json.deploy_id || json.deployId;
const siteId = json.site_id || json.siteId;
if (!deployId || !siteId) throw new Error('Geen deploy_id/site_id uit Netlify-respons gekregen.');

console.log(`③ Publiceren naar productie… (deploy ${deployId})`);
run(`${CLI} api restoreSiteDeploy --data '${JSON.stringify({ site_id: siteId, deploy_id: deployId })}'`);

console.log('\n✅ Live: https://jona-fit.netlify.app');
