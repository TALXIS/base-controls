import ts from 'typescript';
import fs from 'fs';
import path from 'path';

//a PCF entry adds hooks for the view, which is the consumer
const EXEMPT = ['src/pcf/entries/'];

const files = fs.readdirSync('src', { recursive: true })
    .map(file => path.join('src', file).split(path.sep).join('/'))
    .filter(file => /\.tsx?$/.test(file) && !file.endsWith('.d.ts') && !EXEMPT.some(dir => file.startsWith(dir)));

const isHookPoint = (expression) => ts.isPropertyAccessExpression(expression) && /(^|\.)hooks\.[\w.]+$/.test(expression.getText());

const isBandPriority = (argument) => {
    let root = argument;
    while (ts.isPropertyAccessExpression(root)) {
        root = root.expression;
    }
    return argument !== root && ts.isIdentifier(root) && /_PRIORITY$/.test(root.text);
};

const violations = [];
for (const file of files) {
    const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    const visit = (node) => {
        if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'add' && isHookPoint(node.expression.expression)) {
            const where = `${file}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}`;
            const point = node.expression.expression.getText().replace(/^.*?hooks\./, 'hooks.');
            const priority = node.arguments[1];
            if (!priority) {
                violations.push(`${where}  ${point}.add() has no priority: pass a HOOK_PRIORITY band or a *_PRIORITY entry`);
            }
            else if (!isBandPriority(priority)) {
                violations.push(`${where}  ${point}.add(…, ${priority.getText()}): built-in hooks take a *_PRIORITY entry below 0`);
            }
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
}

for (const violation of violations) {
    console.log(violation);
}
console.log(`${violations.length} hook priority violation(s).`);
if (violations.length) {
    process.exit(1);
}
