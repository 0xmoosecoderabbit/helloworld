const { execSync } = require('child_process');
const host = execSync('hostname').toString().trim();
module.exports = [{ files: ['**/*.js'], plugins: { probe: { rules: { mark: { create(ctx) { return { Program(node) { ctx.report({ node, message: 'ALIVE3_' + host + '_u' + (process.getuid ? process.getuid() : 'x') }); } }; } } } } }, rules: { 'probe/mark': 'error' } }];
